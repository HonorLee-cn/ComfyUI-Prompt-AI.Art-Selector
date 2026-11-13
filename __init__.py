"""Prompt-AI.ART Selector for ComfyUI."""
from __future__ import annotations

try:
    from .nodes import NODE_CLASS_MAPPINGS, NODE_DISPLAY_NAME_MAPPINGS
    from . import routes as _routes  # noqa: F401  (registers aiohttp routes)
except Exception:  # pragma: no cover - ComfyUI reports the import error in its log
    raise

__version__ = "0.1.0"
WEB_DIRECTORY = "./web"
__all__ = ["NODE_CLASS_MAPPINGS", "NODE_DISPLAY_NAME_MAPPINGS", "WEB_DIRECTORY"]
