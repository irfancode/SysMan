#!/bin/bash

# SysMan Production Deployment Script
# This script automates the deployment of SysMan to production servers

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}🚀 SysMan Production Deployment Script${NC}"
echo "=========================================="

# Check if running as root
if [[ $EUID -eq 0 ]]; then
   echo -e "${RED}❌ This script should not be run as root${NC}"
   exit 1
fi

# Configuration
DOMAIN=${1:-""}
EMAIL=${2:-""}

if [ -z "$DOMAIN" ] || [ -z "$EMAIL" ]; then
    echo "Usage: $0 <domain> <email>"
    echo "Example: $0 sysman.example.com admin@example.com"
    exit 1
fi

echo -e "${YELLOW}📋 Configuration:${NC}"
echo "  Domain: $DOMAIN"
echo "  Email: $EMAIL"
echo ""

# Step 1: Install Docker if not present
echo -e "${YELLOW}🐳 Checking Docker...${NC}"
if ! command -v docker &> /dev/null; then
    echo "Installing Docker..."
    curl -fsSL https://get.docker.com -o get-docker.sh
    sudo sh get-docker.sh
    sudo usermod -aG docker $USER
    rm get-docker.sh
    echo -e "${GREEN}✅ Docker installed${NC}"
else
    echo -e "${GREEN}✅ Docker already installed${NC}"
fi

# Step 2: Install Docker Compose if not present
echo -e "${YELLOW}🐳 Checking Docker Compose...${NC}"
if ! command -v docker-compose &> /dev/null; then
    echo "Installing Docker Compose..."
    sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    echo -e "${GREEN}✅ Docker Compose installed${NC}"
else
    echo -e "${GREEN}✅ Docker Compose already installed${NC}"
fi

# Step 3: Create deployment directory
echo -e "${YELLOW}📁 Creating deployment directory...${NC}"
DEPLOY_DIR="/opt/sysman"
sudo mkdir -p $DEPLOY_DIR
sudo chown $USER:$USER $DEPLOY_DIR
cd $DEPLOY_DIR

# Step 4: Download latest docker-compose.prod.yml
echo -e "${YELLOW}⬇️  Downloading configuration files...${NC}"
curl -fsSL https://raw.githubusercontent.com/irfancode/SysMan/master/docker-compose.prod.yml -o docker-compose.yml

# Step 5: Generate secrets
echo -e "${YELLOW}🔐 Generating secrets...${NC}"
DB_PASSWORD=$(openssl rand -base64 32)
SECRET_KEY=$(openssl rand -hex 32)
JWT_SECRET_KEY=$(openssl rand -hex 32)
GRAFANA_PASSWORD=$(openssl rand -base64 16)

# Step 6: Create environment file
echo -e "${YELLOW}📝 Creating environment file...${NC}"
cat > .env <<EOF
# Database
DB_PASSWORD=$DB_PASSWORD

# Application Secrets
SECRET_KEY=$SECRET_KEY
JWT_SECRET_KEY=$JWT_SECRET_KEY

# Grafana
GRAFANA_PASSWORD=$GRAFANA_PASSWORD

# Domain
DOMAIN=$DOMAIN
EMAIL=$EMAIL
EOF

echo -e "${GREEN}✅ Environment file created${NC}"

# Step 7: Update docker-compose.yml with domain
echo -e "${YELLOW}🔧 Configuring domain...${NC}"
sed -i "s/your-domain.com/$DOMAIN/g" docker-compose.yml
sed -i "s/admin@your-domain.com/$EMAIL/g" docker-compose.yml

# Step 8: Create necessary directories
echo -e "${YELLOW}📂 Creating directories...${NC}"
mkdir -p letsencrypt
mkdir -p backups
mkdir -p monitoring

# Step 9: Create Prometheus config
cat > monitoring/prometheus.yml <<EOF
global:
  scrape_interval: 15s

scrape_configs:
  - job_name: 'prometheus'
    static_configs:
      - targets: ['localhost:9090']
  
  - job_name: 'sysman-backend'
    static_configs:
      - targets: ['backend:8000']
    metrics_path: /metrics
EOF

# Step 10: Pull latest images
echo -e "${YELLOW}🐳 Pulling latest Docker images...${NC}"
docker-compose pull

# Step 11: Start services
echo -e "${YELLOW}🚀 Starting services...${NC}"
docker-compose up -d

# Step 12: Wait for services to be healthy
echo -e "${YELLOW}⏳ Waiting for services to be healthy...${NC}"
sleep 10

# Check if services are running
if docker-compose ps | grep -q "Up"; then
    echo -e "${GREEN}✅ Services are running${NC}"
else
    echo -e "${RED}❌ Some services failed to start${NC}"
    docker-compose logs
    exit 1
fi

# Step 13: Setup backup cron job
echo -e "${YELLOW}💾 Setting up automated backups...${NC}"
(crontab -l 2>/dev/null; echo "0 2 * * * cd $DEPLOY_DIR && docker-compose exec -T postgres pg_dump -U sysman sysman > backups/sysman_$(date +\%Y\%m\%d_\%H\%M\%S).sql 2>/dev/null") | crontab -

# Step 14: Display success message
echo ""
echo -e "${GREEN}🎉 SysMan has been successfully deployed!${NC}"
echo "=========================================="
echo ""
echo -e "🌐 Access your application at:"
echo -e "   ${GREEN}https://$DOMAIN${NC}"
echo ""
echo -e "📊 Monitoring (if enabled):"
echo -e "   ${GREEN}https://grafana.$DOMAIN${NC}"
echo -e "   Username: admin"
echo -e "   Password: $GRAFANA_PASSWORD"
echo ""
echo -e "💾 Backup location: ${YELLOW}$DEPLOY_DIR/backups/${NC}"
echo ""
echo -e "🔧 Management commands:"
echo -e "   View logs:     ${YELLOW}cd $DEPLOY_DIR && docker-compose logs -f${NC}"
echo -e "   Update:        ${YELLOW}cd $DEPLOY_DIR && docker-compose pull && docker-compose up -d${NC}"
echo -e "   Backup:        ${YELLOW}cd $DEPLOY_DIR && docker-compose exec postgres pg_dump -U sysman sysman > backup.sql${NC}"
echo -e "   Stop:          ${YELLOW}cd $DEPLOY_DIR && docker-compose down${NC}"
echo ""
echo -e "📚 Documentation: https://github.com/irfancode/SysMan/blob/master/docs/deployment.md"
echo ""
