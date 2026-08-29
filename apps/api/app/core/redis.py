from __future__ import annotations

import os

REDIS_URL = os.getenv('REDIS_URL', 'redis://localhost:6379/0')
LIVE_SCORE_TTL = int(os.getenv('LIVE_SCORE_TTL', '20'))
SEARCH_INDEX_TTL = int(os.getenv('SEARCH_INDEX_TTL', '300'))

__all__ = ['REDIS_URL', 'LIVE_SCORE_TTL', 'SEARCH_INDEX_TTL']
