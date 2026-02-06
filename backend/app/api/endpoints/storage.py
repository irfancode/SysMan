from fastapi import APIRouter, Depends

from app.schemas.user import User
from app.api.endpoints.auth import get_current_active_user

router = APIRouter()

@router.get("/")
async def get_storage_info(current_user: User = Depends(get_current_active_user)):
    """Get storage information"""
    # TODO: Implement
    return []

@router.get("/disks")
async def get_disks(current_user: User = Depends(get_current_active_user)):
    """Get disk information"""
    # TODO: Implement
    return []

@router.get("/mounts")
async def get_mounts(current_user: User = Depends(get_current_active_user)):
    """Get mount points"""
    # TODO: Implement
    return []
