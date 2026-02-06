from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from app.api.websocket.system import SystemMetricsManager

websocket_router = APIRouter()
metrics_manager = SystemMetricsManager()

@websocket_router.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    await metrics_manager.connect(websocket)
    
    try:
        while True:
            # Receive messages from client
            data = await websocket.receive_text()
            # Handle client messages if needed
            
    except WebSocketDisconnect:
        await metrics_manager.disconnect(websocket)
    except Exception as e:
        print(f"WebSocket error: {e}")
        await metrics_manager.disconnect(websocket)
