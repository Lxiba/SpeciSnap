from pydantic import BaseModel

class IdentifyRequest(BaseModel):
    image_base64: str
    mime_type: str = "image/jpeg"

class SimilarSpecies(BaseModel):
    name: str
    scientific_name: str = ""
    confidence: float = 0.0
    description: str = ""

class SpeciesResult(BaseModel):
    name: str
    scientific_name: str = ""
    type: str = ""  # "animal", "plant", "flower", "fungus", etc.
    confidence: float = 0.0
    description: str = ""
    habitat: str = ""
    diet_or_plant_type: str = ""
    fun_facts: list[str] = []
    similar_species: list[SimilarSpecies] = []
    wikipedia_url: str = ""
    wikipedia_image_url: str = ""

class IdentifyResponse(BaseModel):
    success: bool
    result: SpeciesResult | None = None
    error: str | None = None
