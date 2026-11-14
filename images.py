"""Safe listing, thumbnails and upload for ComfyUI input/output/temp folders."""
from __future__ import annotations

import io
import mimetypes
import uuid
import os
import time
from pathlib import Path
from typing import Any, Optional
from urllib.parse import quote

try:
    from .security import UnsafePathError, parse_image_spec, resolve_under
except ImportError:  # direct script/test imports
    from security import UnsafePathError, parse_image_spec, resolve_under

IMAGE_EXTENSIONS = {".png", ".jpg", ".jpeg", ".webp", ".bmp", ".gif"}


def _folder_paths():
    import folder_paths  # type: ignore

    return folder_paths


def roots() -> dict[str, Path]:
    folder_paths = _folder_paths()
    values = {
        "input": folder_paths.get_input_directory(),
        "output": folder_paths.get_output_directory(),
        "temp": folder_paths.get_temp_directory(),
    }
    return {key: Path(value) for key, value in values.items() if value}


def list_images(root_name: str, subdir: str = "", limit: int = 120) -> list[dict[str, Any]]:
    allowed = roots()
    if root_name not in allowed:
        raise UnsafePathError("Unknown image root")

    root = allowed[root_name]
    if not root.exists():
        return []

    base = resolve_under(root, subdir)
    if not base.is_dir():
        raise UnsafePathError("Subdirectory does not exist")

    limit = max(1, min(int(limit or 120), 300))
    results: list[dict[str, Any]] = []
    inspected = 0

    for current, directories, files in os.walk(base):
        directories[:] = [name for name in directories if not name.startswith(".")]
        for filename in sorted(files):
            if filename.startswith("."):
                continue
            path = Path(current) / filename
            if path.is_symlink() or path.suffix.lower() not in IMAGE_EXTENSIONS:
                continue
            inspected += 1
            if inspected > 5000:
                break

            relative = path.relative_to(root).as_posix()
            spec = f"{root_name}:{relative}"
            results.append(
                {
                    "path": spec,
                    "root": root_name,
                    "name": path.name,
                    "relative": relative,
                    "url": f"/prompt_ai_art/api/image?path={quote(spec, safe='')}&thumb=1",
                    "fullUrl": f"/prompt_ai_art/api/image?path={quote(spec, safe='')}",
                }
            )
            if len(results) >= limit:
                return results
        if inspected > 5000:
            break

    return results


def list_directories(root_name: str, subdir: str = "") -> list[dict[str, Any]]:
    """List immediate subdirectories so the picker can browse nested folders."""
    allowed = roots()
    if root_name not in allowed:
        raise UnsafePathError("Unknown image root")

    root = allowed[root_name]
    if not root.exists():
        return []

    base = resolve_under(root, subdir)
    if not base.is_dir():
        raise UnsafePathError("Subdirectory does not exist")

    results: list[dict[str, Any]] = []
    for entry in sorted(base.iterdir(), key=lambda item: item.name.casefold()):
        if entry.name.startswith(".") or entry.is_symlink() or not entry.is_dir():
            continue
        relative = (Path(subdir) / entry.name).as_posix().strip("/")
        results.append(
            {
                "name": entry.name,
                "relative": relative,
                "path": f"{root_name}:{relative}",
            }
        )
    return results


def read_image(spec: str, thumb: bool = False) -> tuple[bytes, str]:
    root_name, relative = parse_image_spec(spec)
    allowed = roots()
    if root_name not in allowed:
        raise UnsafePathError("Unknown image root")

    path = resolve_under(allowed[root_name], relative)
    if not path.is_file():
        raise FileNotFoundError(spec)

    if thumb:
        try:
            from PIL import Image

            with Image.open(path) as image:
                image.thumbnail((320, 320))
                if image.mode not in ("RGB", "L"):
                    image = image.convert("RGB")
                output = io.BytesIO()
                image.save(output, format="JPEG", quality=82)
                return output.getvalue(), "image/jpeg"
        except Exception:
            pass

    content_type = mimetypes.guess_type(path.name)[0] or "application/octet-stream"
    return path.read_bytes(), content_type


def save_upload(filename: str, data: bytes) -> dict[str, Any]:
    if len(data) > 20 * 1024 * 1024:
        raise ValueError("Image exceeds 20MB")

    folder_paths = _folder_paths()
    root = Path(folder_paths.get_input_directory())
    root.mkdir(parents=True, exist_ok=True)

    safe_name = Path(filename or "upload.png").name
    suffix = Path(safe_name).suffix.lower()
    if suffix not in IMAGE_EXTENSIONS:
        raise ValueError("Unsupported image extension")

    stamp = time.strftime("%Y%m%d-%H%M%S")
    target_name = f"promptai-{stamp}-{uuid.uuid4().hex[:8]}-{safe_name}"
    target = resolve_under(root, target_name)
    target.write_bytes(data)
    spec = f"input:{target_name}"
    return {
        "path": spec,
        "name": target.name,
        "url": f"/prompt_ai_art/api/image?path={quote(spec, safe='')}&thumb=1",
        "fullUrl": f"/prompt_ai_art/api/image?path={quote(spec, safe='')}",
    }
