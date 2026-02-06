from fastapi import APIRouter

from app.api.endpoints import auth, users, system, services, storage, network, packages, logs

api_router = APIRouter()

# Auth routes
api_router.include_router(auth.router, prefix="/auth", tags=["authentication"])

# User routes
api_router.include_router(users.router, prefix="/users", tags=["users"])

# System routes
api_router.include_router(system.router, prefix="/system", tags=["system"])

# Service routes
api_router.include_router(services.router, prefix="/services", tags=["services"])

# Storage routes
api_router.include_router(storage.router, prefix="/storage", tags=["storage"])

# Network routes
api_router.include_router(network.router, prefix="/network", tags=["network"])

# Package routes
api_router.include_router(packages.router, prefix="/packages", tags=["packages"])

# Log routes
api_router.include_router(logs.router, prefix="/logs", tags=["logs"])
