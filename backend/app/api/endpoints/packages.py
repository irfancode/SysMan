from fastapi import APIRouter, Depends

from app.schemas.user import User
from app.api.endpoints.auth import get_current_active_user

router = APIRouter()

@router.get("/updates")
async def get_updates(current_user: User = Depends(get_current_active_user)):
    """Get available package updates"""
    # TODO: Implement pacman integration
    return []

@router.post("/update")
async def update_system(current_user: User = Depends(get_current_active_user)):
    """Update system packages"""
    # TODO: Implement
    return {"message": "System update started"}

@router.get("/installed")
async def get_installed_packages(
    current_user: User = Depends(get_current_active_user)
):
    """Get installed packages"""
    # TODO: Implement
    return []

@router.post("/install/{package_name}")
async def install_package(
    package_name: str,
    current_user: User = Depends(get_current_active_user)
):
    """Install a package"""
    # TODO: Implement
    return {"message": f"Package {package_name} installed"}

@router.post("/remove/{package_name}")
async def remove_package(
    package_name: str,
    current_user: User = Depends(get_current_active_user)
):
    """Remove a package"""
    # TODO: Implement
    return {"message": f"Package {package_name} removed"}
