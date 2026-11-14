"""SQLite-backed local prompt library for the ComfyUI node."""
from __future__ import annotations

import json
import os
import sqlite3
import threading
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Optional

DATA_DIR = Path(os.environ.get("PROMPT_AI_ART_DATA_DIR", str(Path(__file__).resolve().parent / "data")))
DB_PATH = DATA_DIR / "library.db"

_lock = threading.Lock()


def _now() -> str:
    return datetime.now(timezone.utc).isoformat()


def _connect() -> sqlite3.Connection:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_db() -> None:
    with _lock, _connect() as connection:
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS local_prompts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                title TEXT NOT NULL DEFAULT '',
                prompt_zh TEXT NOT NULL DEFAULT '',
                prompt_en TEXT NOT NULL DEFAULT '',
                negative_prompt TEXT NOT NULL DEFAULT '',
                tags TEXT NOT NULL DEFAULT '[]',
                nsfw_level INTEGER NOT NULL DEFAULT 0,
                source_url TEXT NOT NULL DEFAULT '',
                preview_path TEXT,
                created_at TEXT NOT NULL,
                updated_at TEXT NOT NULL
            )
            """
        )
        connection.execute(
            "CREATE INDEX IF NOT EXISTS local_prompts_updated_idx ON local_prompts(updated_at DESC)"
        )


def _row_to_dict(row: sqlite3.Row) -> dict[str, Any]:
    try:
        tags = json.loads(row["tags"])
    except (TypeError, ValueError):
        tags = []
    return {
        "id": row["id"],
        "title": row["title"],
        "promptZh": row["prompt_zh"],
        "promptEn": row["prompt_en"],
        "negativePrompt": row["negative_prompt"],
        "tags": tags if isinstance(tags, list) else [],
        "nsfwLevel": row["nsfw_level"],
        "sourceUrl": row["source_url"],
        "previewPath": row["preview_path"],
        "createdAt": row["created_at"],
        "updatedAt": row["updated_at"],
        "scope": "local",
    }


def list_prompts(
    query: str = "",
    tag: str = "",
    allow_nsfw: bool = False,
    limit: int = 50,
    offset: int = 0,
    tags: Optional[list[str]] = None,
) -> list[dict[str, Any]]:
    init_db()
    limit = max(1, min(int(limit or 50), 200))
    offset = max(0, int(offset or 0))
    clauses: list[str] = []
    params: list[Any] = []

    if query.strip():
        like = f"%{query.strip()}%"
        clauses.append(
            "(title LIKE ? OR prompt_zh LIKE ? OR prompt_en LIKE ? OR negative_prompt LIKE ? OR tags LIKE ?)"
        )
        params.extend([like, like, like, like, like])
    selected = [value.strip() for value in (tags or []) if value.strip()]
    if not selected and tag.strip():
        selected = [tag.strip()]
    if selected:
        clauses.append(
            "(" + " OR ".join("tags LIKE ?" for _ in selected) + ")"
        )
        params.extend(f'%"{value}"%' for value in selected)
    if not allow_nsfw:
        clauses.append("nsfw_level = 0")

    where = f"WHERE {' AND '.join(clauses)}" if clauses else ""
    params.extend([limit, offset])

    with _lock, _connect() as connection:
        rows = connection.execute(
            f"SELECT * FROM local_prompts {where} ORDER BY updated_at DESC LIMIT ? OFFSET ?",
            params,
        ).fetchall()

    return [_row_to_dict(row) for row in rows]


def list_tags() -> list[dict[str, Any]]:
    """Return tag names with local prompt counts."""
    init_db()
    with _lock, _connect() as connection:
        rows = connection.execute("SELECT tags FROM local_prompts").fetchall()

    counts: dict[str, int] = {}
    for row in rows:
        try:
            values = json.loads(row["tags"])
        except (TypeError, ValueError):
            continue
        if not isinstance(values, list):
            continue
        for value in values:
            name = str(value).strip()
            if name:
                counts[name] = counts.get(name, 0) + 1

    return [
        {"name": name, "count": count}
        for name, count in sorted(counts.items(), key=lambda item: (-item[1], item[0].lower()))
    ]


def get_prompt(prompt_id: int) -> Optional[dict[str, Any]]:
    init_db()
    with _lock, _connect() as connection:
        row = connection.execute("SELECT * FROM local_prompts WHERE id = ?", (prompt_id,)).fetchone()
    return _row_to_dict(row) if row else None


def create_prompt(payload: dict[str, Any]) -> dict[str, Any]:
    init_db()
    now = _now()
    title = str(payload.get("title") or "").strip()
    prompt_zh = str(payload.get("promptZh") or "").strip()
    prompt_en = str(payload.get("promptEn") or "").strip()
    if not title:
        title = (prompt_zh or prompt_en)[:60] or "Untitled"
    tags = payload.get("tags") or []
    if not isinstance(tags, list):
        tags = []

    with _lock, _connect() as connection:
        cursor = connection.execute(
            """
            INSERT INTO local_prompts
              (title, prompt_zh, prompt_en, negative_prompt, tags, nsfw_level,
               source_url, preview_path, created_at, updated_at)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                title,
                prompt_zh,
                prompt_en,
                str(payload.get("negativePrompt") or ""),
                json.dumps([str(tag) for tag in tags][:20], ensure_ascii=False),
                max(0, min(int(payload.get("nsfwLevel") or 0), 2)),
                str(payload.get("sourceUrl") or ""),
                payload.get("previewPath"),
                now,
                now,
            ),
        )
        prompt_id = int(cursor.lastrowid)
    return get_prompt(prompt_id) or {}


def update_prompt(prompt_id: int, payload: dict[str, Any]) -> Optional[dict[str, Any]]:
    existing = get_prompt(prompt_id)
    if not existing:
        return None

    fields = {
        "title": str(payload.get("title", existing["title"]) or "").strip() or existing["title"],
        "prompt_zh": str(payload.get("promptZh", existing["promptZh"]) or ""),
        "prompt_en": str(payload.get("promptEn", existing["promptEn"]) or ""),
        "negative_prompt": str(payload.get("negativePrompt", existing["negativePrompt"]) or ""),
        "tags": json.dumps(payload.get("tags", existing["tags"]) or [], ensure_ascii=False),
        "nsfw_level": max(0, min(int(payload.get("nsfwLevel", existing["nsfwLevel"]) or 0), 2)),
        "source_url": str(payload.get("sourceUrl", existing["sourceUrl"]) or ""),
        "preview_path": payload.get("previewPath", existing["previewPath"]),
        "updated_at": _now(),
    }

    with _lock, _connect() as connection:
        connection.execute(
            """
            UPDATE local_prompts SET title=?, prompt_zh=?, prompt_en=?, negative_prompt=?,
              tags=?, nsfw_level=?, source_url=?, preview_path=?, updated_at=?
            WHERE id=?
            """,
            (
                fields["title"],
                fields["prompt_zh"],
                fields["prompt_en"],
                fields["negative_prompt"],
                fields["tags"],
                fields["nsfw_level"],
                fields["source_url"],
                fields["preview_path"],
                fields["updated_at"],
                prompt_id,
            ),
        )
    return get_prompt(prompt_id)


def delete_prompt(prompt_id: int) -> bool:
    init_db()
    with _lock, _connect() as connection:
        cursor = connection.execute("DELETE FROM local_prompts WHERE id = ?", (prompt_id,))
    return cursor.rowcount > 0
