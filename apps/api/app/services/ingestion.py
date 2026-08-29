from __future__ import annotations

import asyncio
from dataclasses import dataclass
from typing import Any


@dataclass
class IngestionTask:
    source: str
    endpoint: str
    payload: dict[str, Any]


class RateLimitedIngestionWorker:
    def __init__(self, max_requests_per_minute: int = 60, retry_backoff_seconds: int = 5):
        self.max_requests_per_minute = max_requests_per_minute
        self.retry_backoff_seconds = retry_backoff_seconds

    async def enqueue(self, task: IngestionTask) -> None:
        await asyncio.sleep(0)
        return None

    async def process(self, task: IngestionTask) -> dict[str, Any]:
        return {
            'status': 'queued',
            'source': task.source,
            'endpoint': task.endpoint,
            'rate_limited': True,
            'backoff_seconds': self.retry_backoff_seconds,
        }


class RedisLiveCache:
    def __init__(self, ttl_seconds: int = 20):
        self.ttl_seconds = ttl_seconds

    async def set_fixture_tick(self, fixture_id: str, payload: dict[str, Any]) -> None:
        return None

    async def get_fixture_tick(self, fixture_id: str) -> dict[str, Any]:
        return {'fixture_id': fixture_id, 'status': 'live'}
