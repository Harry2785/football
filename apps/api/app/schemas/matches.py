from pydantic import BaseModel


class MatchSummary(BaseModel):
    id: str
    home: str
    away: str
    status: str
    minute: int
    home_score: int
    away_score: int


class MatchEvent(BaseModel):
    minute: int
    event: str
    player: str
    team: str


class MatchDetail(MatchSummary):
    commentary: list[MatchEvent]
