from __future__ import annotations

import json
import stat
import tempfile
import unittest
from pathlib import Path

import storage


class SettingsStorageTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp = tempfile.TemporaryDirectory()
        storage.DATA_DIR = Path(self.temp.name)
        storage.KEY_PATH = Path(self.temp.name) / "api_key"

    def tearDown(self) -> None:
        self.temp.cleanup()

    def test_api_key_is_private_and_masked(self) -> None:
        storage.save_api_key("pa_1234_secret_value")
        mode = stat.S_IMODE(storage.KEY_PATH.stat().st_mode)
        self.assertEqual(mode, 0o600)
        self.assertEqual(storage.get_api_key(), "pa_1234_secret_value")

        public = storage.public_settings()
        self.assertTrue(public["hasApiKey"])
        self.assertEqual(public["apiKeyMasked"], "••••alue")
        self.assertNotIn("pa_1234_secret_value", str(public))

        storage.clear_api_key()
        self.assertFalse(storage.public_settings()["hasApiKey"])

    def test_endpoints_are_fixed(self) -> None:
        legacy = Path(self.temp.name) / "settings.json"
        legacy.write_text(
            json.dumps(
                {
                    "api_base": "https://legacy.invalid",
                    "web_base": "https://legacy.invalid",
                }
            ),
            encoding="utf-8",
        )
        self.assertEqual(storage.load_settings(), storage.DEFAULT_SETTINGS)


if __name__ == "__main__":
    unittest.main()
