from pydantic import BaseModel, Field


class SearchResultItem(BaseModel):
    type: str
    name: str
    detail: str
    league: str | None = None
    club: str | None = None
    score: float = Field(default=0.0)


class SearchResponse(BaseModel):
    query: str
    results: list[SearchResultItem]
    grouped_results: dict[str, list[SearchResultItem]] = Field(default_factory=dict)
    suggestions: list[str] = Field(default_factory=list)
