import asyncio
import json
import psutil
from typing import Set
from fastapi import WebSocket

class SystemMetricsManager:
    def __init__(self):
        self.connections: Set[WebSocket] = set()
        self.running = False
        
    async def connect(self, websocket: WebSocket):
        self.connections.add(websocket)
        if not self.running:
            self.running = True
            asyncio.create_task(self.broadcast_metrics())
    
    async def disconnect(self, websocket: WebSocket):
        self.connections.discard(websocket)
        if not self.connections:
            self.running = False
    
    async def broadcast_metrics(self):
        """Broadcast system metrics to all connected clients every 5 seconds"""
        while self.running and self.connections:
            try:
                metrics = {
                    "type": "metrics",
                    "timestamp": asyncio.get_event_loop().time(),
                    "data": {
                        "cpu": psutil.cpu_percent(interval=1),
                        "memory": psutil.virtual_memory().percent,
                        "disk": psutil.disk_usage('/').percent,
                    }
                }
                
                # Send to all connected clients
                disconnected = set()
                for connection in self.connections:
                    try:
                        await connection.send_text(json.dumps(metrics))
                    except Exception:
                        disconnected.add(connection)
                
                # Remove disconnected clients
                for conn in disconnected:
                    self.connections.discard(conn)
                
                await asyncio.sleep(5)  # Update every 5 seconds
                
            except Exception as e:
                print(f"Error broadcasting metrics: {e}")
                await asyncio.sleep(5)
