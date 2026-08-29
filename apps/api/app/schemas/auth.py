from pydantic import BaseModel, EmailStr, Field


class SignUpRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8)
    name: str = Field(..., min_length=2, max_length=80)


class LoginRequest(BaseModel):
    email: EmailStr
    password: str


class MagicLinkRequest(BaseModel):
    email: EmailStr


class FavoritePayload(BaseModel):
    clubs: list[str] = Field(default_factory=list)
    national_teams: list[str] = Field(default_factory=list)
    leagues: list[str] = Field(default_factory=list)
    players: list[str] = Field(default_factory=list)


class UserResponse(BaseModel):
    id: str
    email: str
    name: str
    favorites: FavoritePayload
    provider: str = 'email'


class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    csrf_token: str
    user: UserResponse


class RefreshTokenRequest(BaseModel):
    refresh_token: str | None = None
