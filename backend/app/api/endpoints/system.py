from fastapi import APIRouter, Depends
import psutil
import platform
from datetime import datetime

from app.schemas.user import User
from app.api.endpoints.auth import get_current_active_user

router = APIRouter()

@router.get("/metrics")
async def get_system_metrics(current_user: User = Depends(get_current_active_user)):
    """Get real-time system metrics"""
    return {
        "cpu": {
            "percent": psutil.cpu_percent(interval=1),
            "count": psutil.cpu_count(),
            "freq": psutil.cpu_freq()._asdict() if psutil.cpu_freq() else None,
        },
        "memory": psutil.virtual_memory()._asdict(),
        "disk": psutil.disk_usage('/')._asdict(),
        "network": psutil.net_io_counters()._asdict(),
        "boot_time": datetime.fromtimestamp(psutil.boot_time()).isoformat(),
        "load_average": psutil.getloadavg() if hasattr(psutil, 'getloadavg') else None,
    }

@router.get("/info")
async def get_system_info(current_user: User = Depends(get_current_active_user)):
    """Get system information"""
    return {
        "platform": platform.system(),
        "platform_release": platform.release(),
        "platform_version": platform.version(),
        "architecture": platform.machine(),
        "hostname": platform.node(),
        "processor": platform.processor(),
    }

@router.get("/processes")
async def get_processes(current_user: User = Depends(get_current_active_user)):
    """Get top processes"""
    processes = []
    for proc in psutil.process_iter(['pid', 'name', 'cpu_percent', 'memory_percent', 'status']):
        try:
            processes.append(proc.info)
        except (psutil.NoSuchProcess, psutil.AccessDenied):
            pass
    
    # Sort by CPU usage
    processes.sort(key=lambda x: x.get('cpu_percent', 0), reverse=True)
    return processes[:20]  # Top 20
