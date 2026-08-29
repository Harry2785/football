from fastapi import APIRouter

router = APIRouter()


@router.get('/')
def status() -> dict[str, str]:
    return {'status': 'healthy', 'service': 'football-fusion-api'}
