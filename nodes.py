"""ComfyUI node definition for Prompt-AI.ART Selector."""
from __future__ import annotations

from typing import Any


class PromptAIArtSelector:
    """A text prompt selector backed by a DOM widget and the local/cloud library."""

    CATEGORY = "Prompt-AI.ART"
    RETURN_TYPES = ("STRING",)
    RETURN_NAMES = ("text",)
    FUNCTION = "run"
    OUTPUT_NODE = False
    DESCRIPTION = "Select, edit and save prompts from Prompt-AI.ART or the local library."

    @classmethod
    def INPUT_TYPES(cls) -> dict[str, Any]:
        return {
            "required": {
                "text": (
                    "STRING",
                    {
                        "multiline": True,
                        "default": "",
                        "dynamicPrompts": False,
                    },
                )
            }
        }

    def run(self, text: str) -> tuple[str]:
        return (text or "",)


NODE_CLASS_MAPPINGS = {"PromptAIArtSelector": PromptAIArtSelector}
NODE_DISPLAY_NAME_MAPPINGS = {"PromptAIArtSelector": "Prompt-AI.ART Selector"}
