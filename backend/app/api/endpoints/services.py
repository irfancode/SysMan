from fastapi import APIRouter, Depends
from typing import List, Optional

from app.schemas.user import User
from app.api.endpoints.auth import get_current_active_user

router = APIRouter()

@router.get("/")
async def get_services(current_user: User = Depends(get_current_active_user)):
    """Get all systemd services"""
    # TODO: Implement systemd integration
    return []

@router.get("/{service_name}")
async def get_service(service_name: str, current_user: User = Depends(get_current_active_user)):
    """Get service details"""
    # TODO: Implement
    return {"name": service_name}

@router.post("/{service_name}/start")
async def start_service(service_name: str, current_user: User = Depends(get_current_active_user)):
    """Start a service"""
    # TODO: Implement
    return {"message": f"Service {service_name} started"}

@router.post("/{service_name}/stop")
async def stop_service(service_name: str, current_user: User = Depends(get_current_active_user)):
    """Stop a service"""
    # TODO: Implement
    return {"message": f"Service {service_name} stopped"}

@router.post("/{service_name}/restart")
async def restart_service(service_name: str, current_user: User = Depends(get_current_active_user)):
    """Restart a service"""
    # TODO: Implement
    return {"message": f"Service {service_name} restarted"}

@router.post("/{service_name}/enable")
async def enable_service(service_name: str, current_user: User = Depends(get_current_active_user)):
    """Enable a service"""
    # TODO: Implement
    return {"message": f"Service {service_name} enabled"}

@router.post("/{service_name}/disable")
async def disable_service(service_name: str, current_user: User = Depends(get_current_active_user)):
    """Disable a service"""
    # TODO: Implement
    return {"message": f"Service {service_name} disabled"}
