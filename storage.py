"""Settings and API key storage. The key is never returned to JavaScript."""
from __future__ import annotations

import json
import os
import stat
from pathlib import Path
from typing import Any, Optional
from urllib.parse import urlparse

DATA_DIR = Path(os.environ.get("PROMPT_AI_ART_DATA_DIR", str(Path(__file__).resolve().parent / "data")))
SETTINGS_PATH = DATA_DIR / "settings.json"
KEY_PATH = DATA_DIR / "api_key"

DEFAULT_SETTINGS = {
    "api_base": "http://localhost:3100",
    "web_base": "http://localhost:5174",
}


def _ensure_dir() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)


def _write_private(path: Path, content: str) -> None:
    _ensure_dir()
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(content, encoding="utf-8")
    try:
        os.chmod(temporary, 0o600)
    except OSError:
        pass
    temporary.replace(path)
    try:
        os.chmod(path, 0o600)
    except OSError:
        pass


def _valid_base(value: str) -> str:
    value = value.strip().rstrip("/")
    parsed = urlparse(value)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise ValueError("API base must be an http(s) URL")
    return value


def load_settings() -> dict[str, str]:
    _ensure_dir()
    settings = dict(DEFAULT_SETTINGS)
    if SETTINGS_PATH.exists():
        try:
            parsed = json.loads(SETTINGS_PATH.read_text(encoding="utf-8"))
            if isinstance(parsed, dict):
                settings.update({key: str(parsed.get(key) or settings[key]) for key in settings})
        except (OSError, ValueError):
            pass
    return settings


def save_settings(api_base: Optional[str] = None, web_base: Optional[str] = None) -> dict[str, str]:
    settings = load_settings()
    if api_base is not None:
        settings["api_base"] = _valid_base(api_base)
    if web_base is not None:
        settings["web_base"] = _valid_base(web_base)
    _write_private(SETTINGS_PATH, json.dumps(settings, indent=2))
    return settings


def get_api_key() -> str:
    try:
        if KEY_PATH.exists():
            return KEY_PATH.read_text(encoding="utf-8").strip()
    except OSError:
        return ""
    return ""


def save_api_key(api_key: str) -> None:
    key = api_key.strip()
    if not key:
        raise ValueError("API key cannot be empty")
    _write_private(KEY_PATH, key)


def clear_api_key() -> None:
    try:
        KEY_PATH.unlink(missing_ok=True)
    except OSError:
        pass


def mask_key(key: str) -> Optional[str]:
    if not key:
        return None
    return f"••••{key[-4:]}" if len(key) >= 4 else "••••"


def public_settings() -> dict[str, Any]:
    settings = load_settings()
    key = get_api_key()
    return {
        "apiBase": settings["api_base"],
        "webBase": settings["web_base"],
        "hasApiKey": bool(key),
        "apiKeyMasked": mask_key(key),
        "keyFileMode": oct(stat.S_IMODE(KEY_PATH.stat().st_mode)) if KEY_PATH.exists() else None,
    }
