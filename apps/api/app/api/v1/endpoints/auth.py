import uuid

from fastapi import APIRouter, HTTPException, Request, Response

from app.core.security import (
    create_access_token,
    create_csrf_token,
    create_refresh_token,
    decode_token,
    hash_password,
    verify_password,
)
from app.schemas.auth import (
    FavoritePayload,
    LoginRequest,
    MagicLinkRequest,
    SignUpRequest,
    TokenResponse,
    UserResponse,
)
from app.services.auth_store import REFRESH_TOKENS, USERS, UserRecord

router = APIRouter()


def _user_to_response(user: UserRecord) -> UserResponse:
    return UserResponse(
        id=user.id,
        email=user.email,
        name=user.name,
        favorites=FavoritePayload(**user.favorites),
        provider=user.provider,
    )


def _get_csrf_from_request(request: Request) -> str:
    header = request.headers.get('x-csrf-token')
    if not header:
        raise HTTPException(status_code=403, detail='Missing CSRF token')
    return header


def _issue_tokens(response: Response, user: UserRecord) -> TokenResponse:
    access_token = create_access_token(user.id)
    refresh_token = create_refresh_token(user.id)
    csrf_token = create_csrf_token()
    REFRESH_TOKENS[refresh_token] = user.id

    response.set_cookie(
        key='access_token',
        value=access_token,
        httponly=True,
        secure=False,
        samesite='lax',
        max_age=900,
    )
    response.set_cookie(
        key='refresh_token',
        value=refresh_token,
        httponly=True,
        secure=False,
        samesite='lax',
        max_age=604800,
    )
    response.set_cookie(
        key='csrf_token',
        value=csrf_token,
        httponly=False,
        secure=False,
        samesite='lax',
        max_age=604800,
    )

    return TokenResponse(
        access_token=access_token,
        refresh_token=refresh_token,
        csrf_token=csrf_token,
        user=_user_to_response(user),
    )


@router.post('/signup', response_model=TokenResponse)
def signup(payload: SignUpRequest, response: Response) -> TokenResponse:
    if payload.email.lower() in {user.email.lower() for user in USERS.values()}:
        raise HTTPException(status_code=409, detail='User already exists')

    user = UserRecord(
        id=str(uuid.uuid4()),
        email=payload.email.lower(),
        name=payload.name,
        password_hash=hash_password(payload.password),
    )
    USERS[user.id] = user

    return _issue_tokens(response, user)


@router.post('/login', response_model=TokenResponse)
def login(payload: LoginRequest, response: Response) -> TokenResponse:
    user = next((item for item in USERS.values() if item.email.lower() == payload.email.lower()), None)
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail='Invalid email or password')

    return _issue_tokens(response, user)


@router.post('/magic-link')
def magic_link(payload: MagicLinkRequest) -> dict[str, str]:
    return {'status': 'sent', 'email': payload.email.lower(), 'message': 'Magic link sent to email inbox'}


@router.post('/logout')
def logout(response: Response, request: Request) -> dict[str, str]:
    _get_csrf_from_request(request)
    response.delete_cookie('access_token')
    response.delete_cookie('refresh_token')
    response.delete_cookie('csrf_token')
    return {'status': 'logged_out'}


@router.post('/refresh', response_model=TokenResponse)
def refresh_token(request: Request, response: Response) -> TokenResponse:
    token = request.cookies.get('refresh_token')
    if not token:
        raise HTTPException(status_code=401, detail='Missing refresh token')

    payload = decode_token(token)
    if payload.get('type') != 'refresh':
        raise HTTPException(status_code=401, detail='Invalid refresh token type')

    user_id = payload.get('sub')
    if user_id not in USERS or REFRESH_TOKENS.get(token) != user_id:
        raise HTTPException(status_code=401, detail='Refresh token rejected')

    user = USERS[user_id]
    return _issue_tokens(response, user)


@router.get('/me', response_model=UserResponse)
def me(request: Request) -> UserResponse:
    token = request.cookies.get('access_token')
    if not token:
        raise HTTPException(status_code=401, detail='Not authenticated')

    payload = decode_token(token)
    user_id = payload.get('sub')
    user = USERS.get(user_id)
    if not user:
        raise HTTPException(status_code=401, detail='User not found')
    return _user_to_response(user)


@router.put('/favorites', response_model=UserResponse)
def update_favorites(payload: FavoritePayload, request: Request) -> UserResponse:
    _get_csrf_from_request(request)
    token = request.cookies.get('access_token')
    if not token:
        raise HTTPException(status_code=401, detail='Not authenticated')

    payload_data = decode_token(token)
    user = USERS.get(payload_data.get('sub'))
    if not user:
        raise HTTPException(status_code=401, detail='User not found')

    user.favorites = {
        'clubs': list(dict.fromkeys(payload.clubs[:20])),
        'national_teams': list(dict.fromkeys(payload.national_teams[:20])),
        'leagues': list(dict.fromkeys(payload.leagues[:20])),
        'players': list(dict.fromkeys(payload.players[:20])),
    }
    return _user_to_response(user)
