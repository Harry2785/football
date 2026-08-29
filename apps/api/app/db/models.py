from __future__ import annotations

from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, Integer, Numeric, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class Team(Base):
    __tablename__ = 'teams'

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    name: Mapped[str] = mapped_column(String(120), unique=True, index=True)
    short_name: Mapped[str | None] = mapped_column(String(40), nullable=True)
    country: Mapped[str | None] = mapped_column(String(80), nullable=True)
    league: Mapped[str | None] = mapped_column(String(80), nullable=True)
    badge_url: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_active: Mapped[bool] = mapped_column(Boolean, default=True)

    players: Mapped[list['Player']] = relationship(back_populates='team')


class Player(Base):
    __tablename__ = 'players'

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    full_name: Mapped[str] = mapped_column(String(160), index=True)
    nationality: Mapped[str | None] = mapped_column(String(80), nullable=True, index=True)
    position: Mapped[str | None] = mapped_column(String(40), nullable=True, index=True)
    current_team_id: Mapped[int | None] = mapped_column(ForeignKey('teams.id'), nullable=True)
    market_value: Mapped[Numeric | None] = mapped_column(Numeric(12, 2), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    team: Mapped[Team | None] = relationship(back_populates='players')


class Fixture(Base):
    __tablename__ = 'fixtures'

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    home_team_id: Mapped[int] = mapped_column(ForeignKey('teams.id'), index=True)
    away_team_id: Mapped[int] = mapped_column(ForeignKey('teams.id'), index=True)
    competition: Mapped[str] = mapped_column(String(80), index=True)
    kickoff_at: Mapped[datetime] = mapped_column(DateTime, index=True)
    status: Mapped[str] = mapped_column(String(20), default='scheduled', index=True)
    home_score: Mapped[int] = mapped_column(Integer, default=0)
    away_score: Mapped[int] = mapped_column(Integer, default=0)
    minute: Mapped[int] = mapped_column(Integer, default=0)


class User(Base):
    __tablename__ = 'users'

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    email: Mapped[str] = mapped_column(String(160), unique=True, index=True)
    name: Mapped[str] = mapped_column(String(80), index=True)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    provider: Mapped[str] = mapped_column(String(30), default='email', index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    favorites: Mapped[list['UserFavorite']] = relationship(back_populates='user')


class UserFavorite(Base):
    __tablename__ = 'user_favorites'

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey('users.id'), index=True)
    category: Mapped[str] = mapped_column(String(30), index=True)
    entity_name: Mapped[str] = mapped_column(String(120), index=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)

    user: Mapped[User] = relationship(back_populates='favorites')
