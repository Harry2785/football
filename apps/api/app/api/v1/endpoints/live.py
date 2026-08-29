from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter()


@router.websocket('/feed')
async def live_feed(websocket: WebSocket) -> None:
    await websocket.accept()
    try:
        while True:
            await websocket.send_json({
                'type': 'fixture_update',
                'fixture_id': 'm_101',
                'status': 'live',
                'minute': 73,
                'home_score': 2,
                'away_score': 1,
                'event': 'Saka scores',
                'timestamp': '2026-08-28T18:30:00Z'
            })
            await websocket.receive_text()
    except WebSocketDisconnect:
        return
