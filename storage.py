"""Settings and API key storage. The key is never returned to JavaScript."""
from __future__ import annotations

import os
import stat
from pathlib import Path
from typing import Any, Optional
from urllib.parse import urlparse

try:
    from .config import DEFAULT_API_BASE, DEFAULT_WEB_BASE
except ImportError:  # direct import in unit tests
    from config import DEFAULT_API_BASE, DEFAULT_WEB_BASE

DATA_DIR = Path(os.environ.get("PROMPT_AI_ART_DATA_DIR", str(Path(__file__).resolve().parent / "data")))
KEY_PATH = DATA_DIR / "api_key"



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


DEFAULT_SETTINGS = {
    "api_base": _valid_base(
        os.environ.get("PROMPT_AI_ART_API_BASE", DEFAULT_API_BASE)
    ),
    "web_base": _valid_base(
        os.environ.get("PROMPT_AI_ART_WEB_BASE", DEFAULT_WEB_BASE)
    ),
}


def load_settings() -> dict[str, str]:
    # Endpoint addresses are deployment configuration, not user preferences.
    # Old settings.json files intentionally no longer override them.
    return dict(DEFAULT_SETTINGS)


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
