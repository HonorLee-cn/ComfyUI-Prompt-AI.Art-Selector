"""Deployment constants for the Prompt-AI.ART ComfyUI node.

These values are intentionally kept inside the node package so the node can be
split into its own repository without importing host-project configuration.
Override endpoints with PROMPT_AI_ART_API_BASE / PROMPT_AI_ART_WEB_BASE.
"""
from __future__ import annotations

# Local/LAN defaults used while testing against the development server.
DEFAULT_API_BASE = "http://192.168.3.236:3100"
DEFAULT_WEB_BASE = "http://192.168.3.236:5174"

# Cloud proxy timeouts (seconds).
CLOUD_API_TIMEOUT_SECONDS = 25
CLOUD_TEST_TIMEOUT_SECONDS = 15
