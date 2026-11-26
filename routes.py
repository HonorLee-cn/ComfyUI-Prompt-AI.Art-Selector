"""Local proxy routes for the Prompt-AI.ART ComfyUI node.

The API key is read from a 0600 file on the ComfyUI host and is never sent to
JavaScript. All cloud calls are proxied through these same-origin routes.
"""
from __future__ import annotations

import asyncio
import uuid
from typing import Any, Optional
from urllib.parse import quote, urlencode

import aiohttp
from aiohttp import web

from server import PromptServer  # type: ignore  # provided by ComfyUI

from . import local_library
from .images import list_directories, list_images, read_image, save_upload
from .security import UnsafePathError
from .config import CLOUD_API_TIMEOUT_SECONDS, CLOUD_TEST_TIMEOUT_SECONDS
from .storage import clear_api_key, get_api_key, load_settings, public_settings, save_api_key

routes = PromptServer.instance.routes


def _error(message: str, status: int = 400) -> web.Response:
    return web.json_response({"error": message}, status=status)


def _api_base() -> str:
    return load_settings()["api_base"].rstrip("/") + "/api/v1"


def _cloud_headers() -> dict[str, str]:
    key = get_api_key()
    if not key:
        raise PermissionError("未绑定 API Key")
    return {"Authorization": f"Bearer {key}", "Accept": "application/json"}


async def _cloud_json(
    method: str,
    path: str,
    *,
    params: Optional[dict[str, Any]] = None,
    json_body: Optional[dict[str, Any]] = None,
    form: Optional[aiohttp.FormData] = None,
    require_key: bool = True,
) -> Any:
    headers = (
        _cloud_headers()
        if require_key or get_api_key()
        else {"Accept": "application/json"}
    )
    timeout = aiohttp.ClientTimeout(total=CLOUD_API_TIMEOUT_SECONDS)
    async with aiohttp.ClientSession(timeout=timeout) as session:
        async with session.request(
            method,
            f"{_api_base()}{path}",
            headers=headers,
            params=params,
            json=json_body,
            data=form,
        ) as response:
            payload = await response.json(content_type=None)
            if response.status >= 400:
                message = "云端请求失败"
                if isinstance(payload, dict):
                    message = payload.get("error", {}).get("message") or message
                raise RuntimeError(f"{message}（HTTP {response.status}）")
            return payload


async def _validate_api_key(key: str) -> None:
    """Reject invalid/revoked keys before persisting them."""
    timeout = aiohttp.ClientTimeout(total=CLOUD_TEST_TIMEOUT_SECONDS)
    headers = {"Authorization": f"Bearer {key}", "Accept": "application/json"}
    async with aiohttp.ClientSession(timeout=timeout) as session:
        async with session.get(f"{_api_base()}/auth/me", headers=headers) as response:
            payload = await response.json(content_type=None)
            if response.status in (401, 403):
                raise PermissionError("API Key 无效、已失效或账号不可用")
            if response.status >= 400:
                message = "验证 API Key 失败"
                if isinstance(payload, dict):
                    message = payload.get("error", {}).get("message") or message
                raise RuntimeError(f"{message}（HTTP {response.status}）")
            if not isinstance(payload, dict) or not payload.get("user"):
                raise RuntimeError("API 返回了无效的用户信息")


def _absolute_media(api_base: str, prompt: dict[str, Any]) -> dict[str, Any]:
    media_items = []
    for item in prompt.get("media") or []:
        copied = dict(item)
        url = copied.get("url")
        if isinstance(url, str) and url.startswith("/"):
            copied["url"] = api_base + url
        variants = copied.get("variants")
        if isinstance(variants, dict):
            copied["variants"] = {
                name: (api_base + value if isinstance(value, str) and value.startswith("/") else value)
                for name, value in variants.items()
            }
        media_items.append(copied)
    prompt = dict(prompt)
    prompt["media"] = media_items
    prompt["preview"] = (
        (media_items[0].get("variants") or {}).get("m")
        or (media_items[0].get("variants") or {}).get("s")
        or media_items[0].get("url")
        if media_items
        else None
    )
    return prompt


def _prompt_scope(prompt: dict[str, Any]) -> str:
    review = prompt.get("review") or {}
    if review.get("blockedAt"):
        return "blocked"
    if review.get("status") == "pending":
        return "pending"
    if prompt.get("isPublic"):
        return "public"
    return "private"


def _map_cloud_prompt(api_base: str, prompt: dict[str, Any], with_scope: bool) -> dict[str, Any]:
    mapped = _absolute_media(api_base, prompt)
    mapped["tags"] = [
        tag.get("nameZh") or tag.get("nameEn") or tag.get("slug")
        for tag in (prompt.get("tags") or [])
        if isinstance(tag, dict)
    ]
    if with_scope:
        mapped["status"] = _prompt_scope(prompt)
    return mapped


@routes.get("/prompt_ai_art/api/settings")
async def get_settings(_request: web.Request) -> web.Response:
    payload = public_settings()
    if payload.get("hasApiKey"):
        try:
            me = await _cloud_json("GET", "/auth/me")
            payload["user"] = me.get("user")
        except Exception:
            payload["user"] = None
    return web.json_response(payload)


@routes.post("/prompt_ai_art/api/settings")
async def update_settings(request: web.Request) -> web.Response:
    try:
        body = await request.json()
    except Exception:
        return _error("请求格式错误")

    try:
        if body.get("clearApiKey"):
            clear_api_key()
        elif body.get("apiKey"):
            key = str(body["apiKey"]).strip()
            if not key:
                return _error("API Key 不能为空")
            await _validate_api_key(key)
            save_api_key(key)
    except PermissionError as error:
        return _error(str(error), 401)
    except (ValueError, OSError) as error:
        return _error(str(error))
    except Exception as error:
        return _error(str(error), 502)

    return web.json_response(public_settings())


@routes.post("/prompt_ai_art/api/settings/test")
async def test_settings(_request: web.Request) -> web.Response:
    try:
        me = await _cloud_json("GET", "/auth/me")
    except PermissionError as error:
        return _error(str(error), 401)
    except Exception as error:
        return _error(str(error), 502)

    return web.json_response({"ok": True, "user": me.get("user"), **public_settings()})


@routes.get("/prompt_ai_art/api/tags")
async def tag_list(_request: web.Request) -> web.Response:
    """Merge local tag names with the public cloud tag list."""
    merged: dict[str, dict[str, Any]] = {}
    for item in local_library.list_tags():
        name = str(item.get("name") or "").strip()
        if not name:
            continue
        count = int(item.get("count") or 0)
        merged[name.lower()] = {
            "id": f"local:{name}",
            "name": name,
            "nameZh": name,
            "nameEn": name,
            "slug": "",
            "usageCount": count,
            "localCount": count,
        }

    try:
        payload = await _cloud_json(
            "GET",
            "/tags/all",
            params={"limit": 500},
            require_key=False,
        )
        for tag in payload.get("data") or []:
            if not isinstance(tag, dict):
                continue
            name = str(
                tag.get("nameZh") or tag.get("nameEn") or tag.get("slug") or ""
            ).strip()
            if not name:
                continue
            key = name.lower()
            entry = merged.get(key, {"name": name, "localCount": 0})
            entry.update(
                {
                    "id": tag.get("id"),
                    "slug": tag.get("slug") or "",
                    "nameZh": tag.get("nameZh") or name,
                    "nameEn": tag.get("nameEn") or "",
                    "usageCount": int(tag.get("usageCount") or 0),
                }
            )
            merged[key] = entry
    except Exception:
        # The local library must remain usable when the site is offline.
        pass

    data = sorted(
        merged.values(),
        key=lambda item: (
            -(item.get("usageCount") or 0),
            -(item.get("localCount") or 0),
            str(item.get("name") or "").lower(),
        ),
    )
    return web.json_response({"data": data})


@routes.get("/prompt_ai_art/api/local/prompts")
async def local_list(request: web.Request) -> web.Response:
    allow_nsfw = request.query.get("nsfw", "false").lower() == "true"
    tags = [
        value.strip()
        for value in request.query.get("tags", "").split(",")
        if value.strip()
    ]
    data = local_library.list_prompts(
        query=request.query.get("q", ""),
        tag=request.query.get("tag", ""),
        allow_nsfw=allow_nsfw,
        limit=int(request.query.get("limit", "50") or 50),
        offset=int(request.query.get("offset", "0") or 0),
        tags=tags,
    )
    return web.json_response({"data": data})


@routes.post("/prompt_ai_art/api/local/prompts")
async def local_create(request: web.Request) -> web.Response:
    try:
        body = await request.json()
        created = local_library.create_prompt(body)
    except Exception as error:
        return _error(str(error))
    return web.json_response({"prompt": created}, status=201)


@routes.patch("/prompt_ai_art/api/local/prompts/{prompt_id}")
async def local_update(request: web.Request) -> web.Response:
    try:
        prompt_id = int(request.match_info["prompt_id"])
        body = await request.json()
        updated = local_library.update_prompt(prompt_id, body)
    except Exception as error:
        return _error(str(error))
    if not updated:
        return _error("本地词条不存在", 404)
    return web.json_response({"prompt": updated})


@routes.delete("/prompt_ai_art/api/local/prompts/{prompt_id}")
async def local_delete(request: web.Request) -> web.Response:
    try:
        prompt_id = int(request.match_info["prompt_id"])
    except ValueError:
        return _error("无效 ID")
    if not local_library.delete_prompt(prompt_id):
        return _error("本地词条不存在", 404)
    return web.json_response({"ok": True})




@routes.get("/prompt_ai_art/api/cloud/user/{username}")
async def cloud_user(request: web.Request) -> web.Response:
    username = request.match_info["username"]
    try:
        payload = await _cloud_json(
            "GET",
            f"/users/{quote(username, safe='')}",
            require_key=False,
        )
    except Exception as error:
        return _error(str(error), 502)
    return web.json_response(payload)

@routes.get("/prompt_ai_art/api/cloud/prompts")
async def cloud_list(request: web.Request) -> web.Response:
    scope = request.query.get("scope", "public")
    api_base = load_settings()["api_base"].rstrip("/")
    params: dict[str, Any] = {
        "limit": min(int(request.query.get("limit", "50") or 50), 60),
    }
    if request.query.get("q"):
        params["q"] = request.query["q"]
    if request.query.get("tags"):
        params["tags"] = request.query["tags"]
    if request.query.get("cursor"):
        params["cursor"] = request.query["cursor"]
    if request.query.get("nsfw") in ("0", "1"):
        params["nsfw"] = request.query["nsfw"]
    author = request.query.get("author")

    if scope == "mine":
        if not get_api_key():
            return _error("未绑定 API Key，无法读取“我的词库”", 401)
        path = "/me/prompts"
        with_scope = True
    else:
        if author:
            path = f"/users/{quote(author, safe='')}/prompts"
        else:
            path = "/prompts"
        with_scope = False

    try:
        payload = await _cloud_json(
            "GET",
            path,
            params=params,
            require_key=scope == "mine",
        )
    except PermissionError as error:
        return _error(str(error), 401)
    except Exception as error:
        return _error(str(error), 502)

    data = [
        _map_cloud_prompt(api_base, prompt, with_scope)
        for prompt in (payload.get("data") or [])
    ]
    return web.json_response(
        {"data": data, "nextCursor": payload.get("nextCursor")}
    )


@routes.post("/prompt_ai_art/api/cloud/save")
async def cloud_save(request: web.Request) -> web.Response:
    # Unbound users may still submit to the public pending area. The API creates
    # those prompts anonymously, so they appear under the system account.
    has_key = bool(get_api_key())

    try:
        body = await request.json()
    except Exception:
        return _error("请求格式错误")

    api_base = load_settings()["api_base"].rstrip("/")
    media_ids: list[str] = []

    try:
        image_path = body.get("imagePath")
        if image_path:
            content, content_type = read_image(str(image_path), thumb=False)
            form = aiohttp.FormData()
            form.add_field(
                "file",
                content,
                filename="comfyui.png",
                content_type=content_type,
            )
            uploaded = await _cloud_json(
                "POST", "/media", form=form, require_key=has_key
            )
            media_id = (uploaded.get("media") or {}).get("id")
            if media_id:
                media_ids.append(media_id)

        prompt_payload = {
            "title": body.get("title") or None,
            "promptZh": body.get("promptZh") or None,
            "promptEn": body.get("promptEn") or None,
            "negativePrompt": body.get("negativePrompt") or None,
            "tags": body.get("tags") or [],
            "nsfwLevel": int(body.get("nsfwLevel") or 0),
            "mediaIds": media_ids,
            "source": "comfyui",
            "sourceUrl": body.get("sourceUrl") or None,
            "sourceSite": "comfyui",
            "clientRef": str(uuid.uuid4()),
        }
        created = await _cloud_json(
            "POST", "/prompts", json_body=prompt_payload, require_key=has_key
        )
    except PermissionError as error:
        return _error(str(error), 401)
    except Exception as error:
        return _error(str(error), 502)

    if not has_key:
        return web.json_response(
            {
                "ok": True,
                "anonymous": True,
                "pending": True,
                "prompt": created,
            },
            status=201,
        )

    prompt = created.get("prompt") or {}
    return web.json_response(
        {"ok": True, "prompt": _map_cloud_prompt(api_base, prompt, True)},
        status=201,
    )


@routes.get("/prompt_ai_art/api/images")
async def image_list(request: web.Request) -> web.Response:
    try:
        data = list_images(
            request.query.get("root", "input"),
            request.query.get("subdir", ""),
            int(request.query.get("limit", "120") or 120),
        )
    except UnsafePathError as error:
        return _error(str(error), 400)
    except Exception as error:
        return _error(str(error), 500)
    return web.json_response({"data": data})


@routes.get("/prompt_ai_art/api/images/directories")
async def image_directories(request: web.Request) -> web.Response:
    try:
        data = list_directories(
            request.query.get("root", "input"),
            request.query.get("subdir", ""),
        )
    except UnsafePathError as error:
        return _error(str(error), 400)
    except Exception as error:
        return _error(str(error), 500)
    return web.json_response({"data": data})


@routes.get("/prompt_ai_art/api/image")
async def image_serve(request: web.Request) -> web.Response:
    try:
        content, content_type = read_image(
            request.query.get("path", ""),
            thumb=request.query.get("thumb", "0") in ("1", "true"),
        )
    except UnsafePathError as error:
        return _error(str(error), 400)
    except FileNotFoundError:
        return _error("图片不存在", 404)
    except Exception as error:
        return _error(str(error), 500)

    response = web.Response(body=content, content_type=content_type)
    response.headers["Cache-Control"] = "private, max-age=60"
    return response


@routes.post("/prompt_ai_art/api/images/upload")
async def image_upload(request: web.Request) -> web.Response:
    if request.content_length and request.content_length > 21 * 1024 * 1024:
        return _error("图片超过 20MB", 413)

    try:
        post = await request.post()
        upload = post.get("file")
        if upload is None or not getattr(upload, "file", None):
            return _error("缺少文件")
        data = upload.file.read()
        saved = save_upload(upload.filename or "upload.png", data)
    except UnsafePathError as error:
        return _error(str(error), 400)
    except Exception as error:
        return _error(str(error), 400)

    return web.json_response({"ok": True, "image": saved})
