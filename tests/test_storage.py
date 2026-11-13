from __future__ import annotations

import stat
import tempfile
import unittest
from pathlib import Path

import storage


class SettingsStorageTests(unittest.TestCase):
    def setUp(self) -> None:
        self.temp = tempfile.TemporaryDirectory()
        storage.DATA_DIR = Path(self.temp.name)
        storage.SETTINGS_PATH = Path(self.temp.name) / "settings.json"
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

    def test_settings_validation(self) -> None:
        storage.save_settings(api_base="http://127.0.0.1:3000", web_base="http://127.0.0.1:5173")
        loaded = storage.load_settings()
        self.assertEqual(loaded["api_base"], "http://127.0.0.1:3000")
        with self.assertRaises(ValueError):
            storage.save_settings(api_base="file:///etc/passwd")


if __name__ == "__main__":
    unittest.main()
