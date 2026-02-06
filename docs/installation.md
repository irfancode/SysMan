# Installation Guide

This guide will help you install and configure SysMan on your Arch Linux system.

## Prerequisites

- Arch Linux (or Arch-based distribution)
- Docker & Docker Compose
- At least 2GB RAM
- 10GB free disk space

## Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/irfancode/SysMan.git
cd SysMan
```

### 2. Configure Environment

Copy the example environment file and edit it:

```bash
cp .env.example .env
nano .env
```

**Required settings:**
- `SECRET_KEY`: Generate a secure random string
- `JWT_SECRET_KEY`: Generate another secure random string
- `DB_PASSWORD`: Set a strong PostgreSQL password

**Optional settings:**
- `SMTP_*`: For email notifications
- `GOOGLE_CLIENT_ID` & `GOOGLE_CLIENT_SECRET`: For Google OAuth
- `GITHUB_CLIENT_ID` & `GITHUB_CLIENT_SECRET`: For GitHub OAuth

### 3. Run Setup Script

```bash
./scripts/setup.sh
```

This will:
- Check Docker installation
- Create necessary directories
- Build Docker images

### 4. Start SysMan

For development:

```bash
docker-compose -f docker-compose.dev.yml up
```

For production:

```bash
docker-compose up -d
```

### 5. Access SysMan

- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs

## Manual Installation

If you prefer not to use Docker, you can install manually.

### Backend Requirements

```bash
# Install system dependencies
sudo pacman -S python python-pip postgresql redis

# Install Python packages
cd backend
pip install -r requirements.txt
```

### Frontend Requirements

```bash
# Install Node.js (if not already installed)
sudo pacman -S nodejs npm

# Install dependencies
cd frontend
npm install
```

### Database Setup

```bash
# Start PostgreSQL
sudo systemctl start postgresql

# Create database and user
sudo -u postgres psql -c "CREATE USER sysman WITH PASSWORD 'your_password';"
sudo -u postgres psql -c "CREATE DATABASE sysman OWNER sysman;"

# Run migrations
cd backend
alembic upgrade head
```

### Running Without Docker

**Terminal 1 - Backend:**
```bash
cd backend
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

**Terminal 3 - Redis:**
```bash
redis-server
```

## Configuration

### PAM Authentication

SysMan uses Linux PAM for authentication. By default, it uses the system authentication configured on your Arch Linux system.

To customize PAM settings, edit `/etc/pam.d/sysman`:

```
auth    required    pam_unix.so
account required    pam_unix.so
```

### Firewall Configuration

If you have a firewall enabled, allow these ports:

```bash
# Using ufw
sudo ufw allow 3000/tcp  # Frontend
sudo ufw allow 8000/tcp  # Backend API

# Using firewalld
sudo firewall-cmd --permanent --add-port=3000/tcp
sudo firewall-cmd --permanent --add-port=8000/tcp
sudo firewall-cmd --reload
```

### SSL/TLS Configuration

For production, you should use HTTPS. Here's how to set it up with Let's Encrypt:

```bash
# Install certbot
sudo pacman -S certbot

# Obtain certificate
sudo certbot certonly --standalone -d your-domain.com

# Update docker-compose.yml to use the certificates
```

## Troubleshooting

### Docker Permission Denied

If you get permission errors:

```bash
# Add your user to the docker group
sudo usermod -aG docker $USER

# Log out and back in, or run:
newgrp docker
```

### Database Connection Failed

Check that PostgreSQL is running:

```bash
sudo systemctl status postgresql

# If not running:
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### Port Already in Use

If ports 3000 or 8000 are already in use:

```bash
# Find what's using the port
sudo lsof -i :3000

# Change ports in .env file
FRONTEND_PORT=3001
BACKEND_PORT=8001
```

### Authentication Issues

If you can't log in:

1. Check PAM configuration
2. Verify the user exists: `id username`
3. Check logs: `docker-compose logs backend`

### WebSocket Connection Issues

If real-time updates aren't working:

1. Check firewall settings
2. Verify WebSocket URL in browser console
3. Check backend logs for WebSocket errors

## Updating SysMan

To update to the latest version:

```bash
# Pull latest changes
git pull origin main

# Rebuild Docker images
docker-compose down
docker-compose build --no-cache
docker-compose up -d

# Run database migrations
docker-compose exec backend alembic upgrade head
```

## Uninstallation

To completely remove SysMan:

```bash
# Stop and remove containers
docker-compose down -v

# Remove images
docker rmi sysman-frontend sysman-backend

# Remove data (optional)
sudo rm -rf postgres_data redis_data
```

## Next Steps

- Read the [User Manual](user-manual.md)
- Check the [API Documentation](api.md)
- Review [Contributing Guidelines](../CONTRIBUTING.md)

## Getting Help

- GitHub Issues: https://github.com/irfancode/SysMan/issues
- Discussions: https://github.com/irfancode/SysMan/discussions
