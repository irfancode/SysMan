.PHONY: help build up down logs shell test clean deploy

help: ## Show this help message
	@echo "SysMan - Available Commands:"
	@echo ""
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  \033[36m%-15s\033[0m %s\n", $$1, $$2}' $(MAKEFILE_LIST)

build: ## Build all Docker images
	docker-compose build

up: ## Start all services in detached mode
	docker-compose up -d

down: ## Stop all services
	docker-compose down

logs: ## View logs from all services
	docker-compose logs -f

shell-backend: ## Open shell in backend container
	docker-compose exec backend /bin/bash

shell-frontend: ## Open shell in frontend container
	docker-compose exec frontend /bin/sh

test: ## Run all tests
	docker-compose exec backend pytest

db-migrate: ## Run database migrations
	docker-compose exec backend alembic upgrade head

db-backup: ## Backup PostgreSQL database
	@mkdir -p backups
	@docker-compose exec -T postgres pg_dump -U sysman sysman > backups/sysman_$$(date +%Y%m%d_%H%M%S).sql
	@echo "Backup created in backups/"

db-restore: ## Restore PostgreSQL database from backup file
	@if [ -z "$(file)" ]; then echo "Usage: make db-restore file=backups/backup.sql"; exit 1; fi
	docker-compose exec -T postgres psql -U sysman sysman < $(file)

clean: ## Remove all containers, volumes, and images
	docker-compose down -v --rmi all

deploy-prod: ## Deploy to production (requires domain and email)
	@if [ -z "$(domain)" ] || [ -z "$(email)" ]; then \
		echo "Usage: make deploy-prod domain=your-domain.com email=admin@example.com"; \
		exit 1; \
	fi
	./scripts/deploy.sh $(domain) $(email)

update: ## Pull latest images and restart
	docker-compose pull
	docker-compose up -d

status: ## Show status of all containers
	docker-compose ps
