#!/bin/bash

# SysMan Development Setup Script

echo "🚀 Setting up SysMan development environment..."

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

# Copy environment file if it doesn't exist
if [ ! -f .env ]; then
    echo "📋 Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your configuration"
fi

# Create necessary directories
mkdir -p docker/postgres docker/redis

# Build and start services
echo "🏗️  Building Docker images..."
docker-compose -f docker-compose.dev.yml build

echo "🎉 Setup complete!"
echo ""
echo "To start the development environment, run:"
echo "  docker-compose -f docker-compose.dev.yml up"
echo ""
echo "The application will be available at:"
echo "  Frontend: http://localhost:3000"
echo "  Backend API: http://localhost:8000"
echo "  API Docs: http://localhost:8000/docs"
