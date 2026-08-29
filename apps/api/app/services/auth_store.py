from __future__ import annotations

from dataclasses import dataclass, field


@dataclass
class UserRecord:
    id: str
    email: str
    name: str
    password_hash: str
    provider: str = 'email'
    favorites: dict[str, list[str]] = field(default_factory=lambda: {
        'clubs': [],
        'national_teams': [],
        'leagues': [],
        'players': [],
    })


USERS: dict[str, UserRecord] = {}
REFRESH_TOKENS: dict[str, str] = {}
