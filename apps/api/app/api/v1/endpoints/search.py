from difflib import SequenceMatcher, get_close_matches

from fastapi import APIRouter, Query

from app.schemas.search import SearchResponse, SearchResultItem

router = APIRouter()

DATASET = [
    {
        'type': 'Team',
        'name': 'Manchester City',
        'detail': 'Premier League • England',
        'league': 'Premier League',
        'club': 'Manchester City',
        'score': 98,
    },
    {
        'type': 'Player',
        'name': 'Phil Foden',
        'detail': 'Midfielder • England',
        'league': 'Premier League',
        'club': 'Manchester City',
        'score': 95,
    },
    {
        'type': 'Team',
        'name': 'Inter Milan',
        'detail': 'Serie A • Italy',
        'league': 'Serie A',
        'club': 'Inter Milan',
        'score': 94,
    },
    {
        'type': 'Player',
        'name': 'Virgil van Dijk',
        'detail': 'Defender • Netherlands',
        'league': 'Premier League',
        'club': 'Liverpool',
        'score': 89,
    },
    {
        'type': 'Team',
        'name': 'Real Madrid',
        'detail': 'LaLiga • Spain',
        'league': 'LaLiga',
        'club': 'Real Madrid',
        'score': 96,
    },
    {
        'type': 'Player',
        'name': 'Jude Bellingham',
        'detail': 'Midfielder • England',
        'league': 'LaLiga',
        'club': 'Real Madrid',
        'score': 97,
    },
    {
        'type': 'Team',
        'name': 'Arsenal',
        'detail': 'Premier League • England',
        'league': 'Premier League',
        'club': 'Arsenal',
        'score': 92,
    },
    {
        'type': 'Player',
        'name': 'Bukayo Saka',
        'detail': 'Forward • England',
        'league': 'Premier League',
        'club': 'Arsenal',
        'score': 91,
    },
]


def _match_score(query: str, candidate: str) -> float:
    query = query.strip().lower()
    candidate = candidate.lower()
    if not query:
        return 0.0
    if query in candidate:
        return 100.0 - min(25.0, len(query) * 2.5)
    similarity = SequenceMatcher(None, query, candidate).ratio() * 100
    return similarity


@router.get('/', response_model=SearchResponse)
def search(query: str = Query(default=''), limit: int = Query(default=8, ge=1, le=20)) -> SearchResponse:
    normalized = query.strip()
    if not normalized:
        items = [
            SearchResultItem(
                type=item['type'],
                name=item['name'],
                detail=item['detail'],
                league=item.get('league'),
                club=item.get('club'),
                score=float(item['score']),
            )
            for item in DATASET[:limit]
        ]
        return SearchResponse(query=normalized, results=items, grouped_results={'Team': [i for i in items if i.type == 'Team'], 'Player': [i for i in items if i.type == 'Player']})

    scored = []
    for item in DATASET:
        haystack = ' '.join([
            item['name'],
            item['detail'],
            item.get('league', ''),
            item.get('club', ''),
        ]).lower()
        score = _match_score(normalized, haystack)
        if score >= 30:
            scored.append({
                'type': item['type'],
                'name': item['name'],
                'detail': item['detail'],
                'league': item.get('league'),
                'club': item.get('club'),
                'score': round(score, 2),
            })

    scored.sort(key=lambda item: item['score'], reverse=True)
    results = [SearchResultItem(**item) for item in scored[:limit]]

    grouped = {
        'Team': [item for item in results if item.type == 'Team'],
        'Player': [item for item in results if item.type == 'Player'],
    }
    suggestions = get_close_matches(normalized, [item['name'] for item in DATASET], n=3, cutoff=0.4)

    return SearchResponse(query=normalized, results=results, grouped_results=grouped, suggestions=suggestions)
