from fastapi import APIRouter

router = APIRouter()

FEED_ITEMS = [
    {
        'tag': 'Breaking',
        'title': 'Arsenal accelerate recruitment as midfield rebuild takes shape',
        'summary': 'Multiple sources indicate a new holding midfielder is at the top of the shortlist after a dramatic run of injuries.',
        'time': '3m ago',
        'tone': 'emerald',
    },
    {
        'tag': 'Analysis',
        'title': 'How PSG are turning their high press into top-end transition threat',
        'summary': 'The Parisians have produced 19 high-intensity turnovers in their last three matches.',
        'time': '18m ago',
        'tone': 'sky',
    },
    {
        'tag': 'Rumour',
        'title': 'Juventus weighing up summer move for winger as vacancy grows',
        'summary': 'A bid could land before the domestic window closes, depending on player appetite.',
        'time': '42m ago',
        'tone': 'amber',
    },
]


@router.get('/')
def feed() -> dict[str, list[dict[str, str]]]:
    return {'items': FEED_ITEMS}
