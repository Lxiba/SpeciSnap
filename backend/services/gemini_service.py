import base64
import json
import os
import time

from google import genai
from google.genai import types

from prompts.identification_prompt import SPECIES_IDENTIFICATION_PROMPT

MODELS = ["gemini-2.5-flash", "gemini-2.0-flash", "gemini-2.0-flash-lite"]
MAX_RETRIES = 2
RETRY_DELAY = 5


def get_client():
    api_key = os.getenv("GEMINI_API_KEY")
    if not api_key or api_key == "your_gemini_api_key_here":
        raise ValueError("GEMINI_API_KEY is not configured. Please set it in backend/.env")
    return genai.Client(api_key=api_key)


def _call_gemini(client, model: str, image_bytes: bytes, mime_type: str) -> dict:
    """Make the actual Gemini API call."""
    response = client.models.generate_content(
        model=model,
        contents=[
            types.Content(
                parts=[
                    types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
                    types.Part.from_text(text=SPECIES_IDENTIFICATION_PROMPT),
                ]
            )
        ],
        config=types.GenerateContentConfig(
            response_mime_type="application/json",
            temperature=0.3,
        ),
    )
    return json.loads(response.text)


def identify_species(image_base64: str, mime_type: str) -> dict:
    """Send image to Gemini Vision API, trying multiple models with retry."""
    client = get_client()
    image_bytes = base64.b64decode(image_base64)

    last_error = None
    for model in MODELS:
        for attempt in range(MAX_RETRIES):
            try:
                return _call_gemini(client, model, image_bytes, mime_type)
            except Exception as e:
                last_error = e
                error_str = str(e)
                if "429" in error_str or "RESOURCE_EXHAUSTED" in error_str:
                    if attempt < MAX_RETRIES - 1:
                        time.sleep(RETRY_DELAY)
                        continue
                    break
                break

    raise last_error
