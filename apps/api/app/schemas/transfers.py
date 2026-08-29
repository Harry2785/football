from pydantic import BaseModel


class TransferItem(BaseModel):
    type: str
    player: str
    club: str
    fee: str
    league: str


class TransferResponse(BaseModel):
    items: list[TransferItem]
