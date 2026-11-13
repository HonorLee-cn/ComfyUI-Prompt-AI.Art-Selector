from __future__ import annotations

import tempfile
import unittest
from pathlib import Path

import local_library


class LocalLibraryTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp = tempfile.TemporaryDirectory()
        local_library.DATA_DIR = Path(self.temp.name)
        local_library.DB_PATH = Path(self.temp.name) / "library.db"
        local_library.init_db()

    def tearDown(self) -> None:
        self.temp.cleanup()

    def test_crud_and_search(self) -> None:
        created = local_library.create_prompt(
            {
                "title": "Neon cat",
                "promptZh": "霓虹猫",
                "promptEn": "neon cat",
                "tags": ["霓虹", "cyberpunk"],
                "nsfwLevel": 0,
            }
        )
        self.assertGreater(created["id"], 0)
        self.assertEqual(created["tags"], ["霓虹", "cyberpunk"])

        found = local_library.list_prompts(query="霓虹")
        self.assertEqual(len(found), 1)
        tagged = local_library.list_prompts(tag="cyberpunk")
        self.assertEqual(len(tagged), 1)
        self.assertEqual(local_library.list_prompts(tag="missing"), [])

        updated = local_library.update_prompt(created["id"], {"title": "Neon cat v2"})
        self.assertEqual(updated["title"], "Neon cat v2")
        self.assertEqual(local_library.get_prompt(created["id"])["title"], "Neon cat v2")
        self.assertTrue(local_library.delete_prompt(created["id"]))
        self.assertIsNone(local_library.get_prompt(created["id"]))

    def test_persists_after_reconnect(self) -> None:
        local_library.create_prompt({"title": "Persist", "promptEn": "persist"})
        local_library.DB_PATH = Path(self.temp.name) / "library.db"
        rows = local_library.list_prompts()
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["title"], "Persist")

    def test_nsfw_filter(self) -> None:
        local_library.create_prompt({"title": "Safe", "promptEn": "safe", "nsfwLevel": 0})
        local_library.create_prompt({"title": "NSFW", "promptEn": "nsfw", "nsfwLevel": 2})

        self.assertEqual(len(local_library.list_prompts(allow_nsfw=False)), 1)
        self.assertEqual(len(local_library.list_prompts(allow_nsfw=True)), 2)


if __name__ == "__main__":
    unittest.main()
