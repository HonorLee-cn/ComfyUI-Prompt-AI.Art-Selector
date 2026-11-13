from __future__ import annotations

import tempfile
import unittest
from pathlib import Path

from security import UnsafePathError, parse_image_spec, resolve_under


class PathSecurityTests(unittest.TestCase):
    def test_resolves_inside_root(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            (root / "sub").mkdir()
            (root / "sub" / "image.png").write_bytes(b"x")
            resolved = resolve_under(root, "sub/image.png")
            self.assertTrue(str(resolved).startswith(str(root.resolve())))

    def test_rejects_parent_traversal(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            with self.assertRaises(UnsafePathError):
                resolve_under(root, "../secret.txt")
            with self.assertRaises(UnsafePathError):
                resolve_under(root, "sub/../../secret.txt")

    def test_rejects_absolute_paths(self) -> None:
        with tempfile.TemporaryDirectory() as temp:
            with self.assertRaises(UnsafePathError):
                resolve_under(Path(temp), "/etc/passwd")

    def test_rejects_symlink_escape(self) -> None:
        with tempfile.TemporaryDirectory() as temp, tempfile.TemporaryDirectory() as outside:
            root = Path(temp)
            secret = Path(outside) / "secret.txt"
            secret.write_text("secret")
            link = root / "escape"
            try:
                link.symlink_to(secret)
            except OSError:
                self.skipTest("symlinks unavailable")
            with self.assertRaises(UnsafePathError):
                resolve_under(root, "escape")

    def test_image_spec(self) -> None:
        self.assertEqual(parse_image_spec("input:sub/a.png"), ("input", "sub/a.png"))
        with self.assertRaises(UnsafePathError):
            parse_image_spec("etc/passwd")
        with self.assertRaises(UnsafePathError):
            parse_image_spec("unknown:a.png")


if __name__ == "__main__":
    unittest.main()
