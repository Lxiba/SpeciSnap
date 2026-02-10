import httpx

WIKIPEDIA_API_URL = "https://en.wikipedia.org/api/rest_v1"


async def get_species_info(species_name: str) -> dict:
    """Fetch summary and thumbnail from Wikipedia for a species."""
    result = {"wikipedia_url": "", "wikipedia_image_url": ""}

    if not species_name or species_name == "Not a living organism":
        return result

    search_term = species_name.replace(" ", "_")

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(
                f"{WIKIPEDIA_API_URL}/page/summary/{search_term}",
                headers={"User-Agent": "SpeciSnap/1.0 (species identification app)"},
                follow_redirects=True,
            )

            if response.status_code == 200:
                data = response.json()
                result["wikipedia_url"] = data.get("content_urls", {}).get("desktop", {}).get("page", "")
                if "thumbnail" in data:
                    result["wikipedia_image_url"] = data["thumbnail"].get("source", "")
    except (httpx.HTTPError, Exception):
        pass

    return result
