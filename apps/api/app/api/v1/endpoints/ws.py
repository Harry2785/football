from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter()


@router.websocket('/live')
async def websocket_live(websocket: WebSocket) -> None:
    await websocket.accept()
    try:
        while True:
            await websocket.send_json({
                'event': 'score_update',
                'fixture': 'm_101',
                'minute': 75,
                'home_score': 2,
                'away_score': 1,
                'clock': '75'
            })
            await websocket.receive_text()
    except WebSocketDisconnect:
        return
