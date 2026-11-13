"""Path safety helpers for local image access."""
from __future__ import annotations

from pathlib import Path


class UnsafePathError(ValueError):
    pass


def resolve_under(root: str | Path, relative: str) -> Path:
    """Resolve a relative path and reject absolute paths, traversal and symlink escapes."""
    root_path = Path(root).resolve()
    raw = (relative or "").replace("\\", "/").strip()
    if raw.startswith("/"):
        raise UnsafePathError("Absolute paths are not allowed")

    parts = Path(raw).parts
    if any(part == ".." for part in parts):
        raise UnsafePathError("Parent traversal is not allowed")

    target = (root_path / raw).resolve()
    if target != root_path and root_path not in target.parents:
        raise UnsafePathError("Path escapes the allowed root")
    return target


def parse_image_spec(spec: str) -> tuple[str, str]:
    if ":" not in spec:
        raise UnsafePathError("Image path must be root:relative")
    root, relative = spec.split(":", 1)
    if root not in ("input", "output", "temp"):
        raise UnsafePathError("Unknown image root")
    return root, relative
