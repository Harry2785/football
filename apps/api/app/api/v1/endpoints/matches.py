from fastapi import APIRouter

router = APIRouter()


@router.get('/')
def list_matches() -> dict[str, list[dict[str, object]]]:
    return {
        'matches': [
            {'id': 'm_101', 'home': 'Arsenal', 'away': 'Manchester City', 'status': 'live', 'minute': 72, 'home_score': 2, 'away_score': 1},
            {'id': 'm_102', 'home': 'Real Madrid', 'away': 'Barcelona', 'status': 'finished', 'minute': 90, 'home_score': 2, 'away_score': 2},
            {'id': 'm_103', 'home': 'Inter', 'away': 'Napoli', 'status': 'upcoming', 'minute': 0, 'home_score': 0, 'away_score': 0}
        ]
    }


@router.get('/{match_id}')
def get_match(match_id: str) -> dict[str, object]:
    return {
        'id': match_id,
        'home': 'Arsenal',
        'away': 'Manchester City',
        'status': 'live',
        'minute': 72,
        'home_score': 2,
        'away_score': 1,
        'commentary': [
            {'minute': 54, 'event': 'Goal', 'player': 'Bukayo Saka', 'team': 'Arsenal'},
            {'minute': 67, 'event': 'Yellow card', 'player': 'Rodri', 'team': 'Manchester City'}
        ]
    }
