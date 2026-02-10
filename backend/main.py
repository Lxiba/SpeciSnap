import asyncio
import os
import sys

from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Add backend directory to path so imports work
sys.path.insert(0, os.path.dirname(__file__))

load_dotenv()

from models.schemas import IdentifyRequest, IdentifyResponse, SpeciesResult, SimilarSpecies
from services.gemini_service import identify_species
from services.wikipedia_service import get_species_info

app = FastAPI(title="SpeciSnap API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/health")
async def health_check():
    return {"status": "healthy"}


@app.post("/api/identify", response_model=IdentifyResponse)
async def identify(request: IdentifyRequest):
    try:
        max_base64_size = 14_000_000
        if len(request.image_base64) > max_base64_size:
            return IdentifyResponse(
                success=False,
                error="Image is too large. Please upload an image smaller than 10MB.",
            )

        gemini_result = await asyncio.to_thread(
            identify_species, request.image_base64, request.mime_type
        )

        if not gemini_result.get("is_living_organism", True):
            return IdentifyResponse(
                success=False,
                error=gemini_result.get(
                    "description",
                    "The image does not appear to contain a living organism. Please upload a photo of an animal, plant, or flower.",
                ),
            )

        similar = [
            SimilarSpecies(
                name=s.get("name", ""),
                scientific_name=s.get("scientific_name", ""),
                confidence=s.get("confidence", 0.0),
                description=s.get("description", ""),
            )
            for s in gemini_result.get("similar_species", [])
        ]

        species = SpeciesResult(
            name=gemini_result.get("name", "Unknown"),
            scientific_name=gemini_result.get("scientific_name", ""),
            type=gemini_result.get("type", ""),
            confidence=gemini_result.get("confidence", 0.0),
            description=gemini_result.get("description", ""),
            habitat=gemini_result.get("habitat", ""),
            diet_or_plant_type=gemini_result.get("diet_or_plant_type", ""),
            fun_facts=gemini_result.get("fun_facts", []),
            similar_species=similar,
        )

        try:
            wiki_info = await get_species_info(species.name)
            species.wikipedia_url = wiki_info.get("wikipedia_url", "")
            species.wikipedia_image_url = wiki_info.get("wikipedia_image_url", "")
        except Exception:
            pass

        return IdentifyResponse(success=True, result=species)

    except ValueError as e:
        return IdentifyResponse(success=False, error=str(e))
    except Exception as e:
        error_str = str(e)
        if "429" in error_str or "RESOURCE_EXHAUSTED" in error_str:
            return IdentifyResponse(
                success=False,
                error="Rate limit reached — the AI service is temporarily busy. Please wait about 60 seconds and try again.",
            )
        return IdentifyResponse(
            success=False,
            error=f"An error occurred during identification. Please try again. ({type(e).__name__}: {error_str[:200]})",
        )
