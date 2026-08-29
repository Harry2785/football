from fastapi import APIRouter

router = APIRouter()


@router.get('/')
def list_transfers() -> dict[str, list[dict[str, str]]]:
    return {
        'items': [
            {'type': 'confirmed', 'player': 'Pedro Neto', 'club': 'Arsenal', 'fee': '€60m', 'league': 'Premier League'},
            {'type': 'loan', 'player': 'Rasmus Hojlund', 'club': 'Juventus', 'fee': 'Season long', 'league': 'Serie A'},
            {'type': 'rumour', 'player': 'Milos Kerkez', 'club': 'Bournemouth', 'fee': '€35m', 'league': 'Premier League'}
        ]
    }
