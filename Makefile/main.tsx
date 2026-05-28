# Makefile for Mahavitaran Pole Management System
# Provides convenient commands for Docker and development

.PHONY: help install dev build test lint clean docker-dev docker-prod docker-build docker-push deploy

# Default target
.DEFAULT_GOAL := help

# Colors for output
BLUE := \033[0;34m
GREEN := \033[0;32m
YELLOW := \033[0;33m
RED := \033[0;31m
NC := \033[0m # No Color

help: ## Show this help message
	@echo "$(BLUE)Mahavitaran Pole Management System$(NC)"
	@echo "$(GREEN)Available commands:$(NC)"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(YELLOW)%-20s$(NC) %s\n", $$1, $$2}'

install: ## Install dependencies
	@echo "$(BLUE)Installing dependencies...$(NC)"
	npm install
	@echo "$(GREEN)✓ Dependencies installed$(NC)"

dev: ## Start development server (non-Docker)
	@echo "$(BLUE)Starting development server...$(NC)"
	npm run dev

build: ## Build for production (non-Docker)
	@echo "$(BLUE)Building application...$(NC)"
	npm run build
	@echo "$(GREEN)✓ Build complete$(NC)"

test: ## Run tests
	@echo "$(BLUE)Running tests...$(NC)"
	npm run test:run
	@echo "$(GREEN)✓ Tests complete$(NC)"

test-watch: ## Run tests in watch mode
	@echo "$(BLUE)Running tests in watch mode...$(NC)"
	npm run test

test-coverage: ## Run tests with coverage
	@echo "$(BLUE)Running tests with coverage...$(NC)"
	npm run test:coverage

test-ui: ## Run tests with UI
	@echo "$(BLUE)Starting test UI...$(NC)"
	npm run test:ui

lint: ## Run TypeScript type check
	@echo "$(BLUE)Running type check...$(NC)"
	npm run lint
	@echo "$(GREEN)✓ Type check complete$(NC)"

clean: ## Clean build artifacts and dependencies
	@echo "$(YELLOW)Cleaning build artifacts...$(NC)"
	rm -rf dist node_modules coverage .vite
	@echo "$(GREEN)✓ Clean complete$(NC)"

# Docker commands
docker-dev: ## Start development server in Docker
	@echo "$(BLUE)Starting Docker development environment...$(NC)"
	docker-compose up dev

docker-dev-bg: ## Start development server in Docker (background)
	@echo "$(BLUE)Starting Docker development environment in background...$(NC)"
	docker-compose up -d dev
	@echo "$(GREEN)✓ Dev server running at http://localhost:5173$(NC)"

docker-prod: ## Start production server in Docker
	@echo "$(BLUE)Starting Docker production environment...$(NC)"
	docker-compose up prod

docker-prod-bg: ## Start production server in Docker (background)
	@echo "$(BLUE)Starting Docker production environment in background...$(NC)"
	docker-compose up -d prod
	@echo "$(GREEN)✓ Production server running at http://localhost:8080$(NC)"

docker-build: ## Build Docker images
	@echo "$(BLUE)Building Docker images...$(NC)"
	docker-compose build
	@echo "$(GREEN)✓ Docker images built$(NC)"

docker-build-dev: ## Build development Docker image
	@echo "$(BLUE)Building development Docker image...$(NC)"
	docker-compose build dev
	@echo "$(GREEN)✓ Development image built$(NC)"

docker-build-prod: ## Build production Docker image
	@echo "$(BLUE)Building production Docker image...$(NC)"
	docker-compose build prod
	@echo "$(GREEN)✓ Production image built$(NC)"

docker-logs: ## View Docker logs
	docker-compose logs -f

docker-logs-dev: ## View development Docker logs
	docker-compose logs -f dev

docker-logs-prod: ## View production Docker logs
	docker-compose logs -f prod

docker-stop: ## Stop Docker containers
	@echo "$(YELLOW)Stopping Docker containers...$(NC)"
	docker-compose stop
	@echo "$(GREEN)✓ Containers stopped$(NC)"

docker-down: ## Stop and remove Docker containers
	@echo "$(YELLOW)Stopping and removing Docker containers...$(NC)"
	docker-compose down
	@echo "$(GREEN)✓ Containers removed$(NC)"

docker-restart: ## Restart Docker containers
	@echo "$(BLUE)Restarting Docker containers...$(NC)"
	docker-compose restart
	@echo "$(GREEN)✓ Containers restarted$(NC)"

docker-clean: ## Remove Docker containers, images, and volumes
	@echo "$(RED)Removing all Docker artifacts...$(NC)"
	docker-compose down -v
	docker system prune -f
	@echo "$(GREEN)✓ Docker cleanup complete$(NC)"

docker-ps: ## List running Docker containers
	docker-compose ps

docker-exec-dev: ## Execute shell in development container
	@echo "$(BLUE)Opening shell in dev container...$(NC)"
	docker-compose exec dev sh

docker-exec-prod: ## Execute shell in production container
	@echo "$(BLUE)Opening shell in prod container...$(NC)"
	docker-compose exec prod sh

# Docker Registry commands
docker-login: ## Login to Docker Hub
	@echo "$(BLUE)Logging in to Docker Hub...$(NC)"
	docker login

docker-tag: ## Tag image for Docker Hub
	@echo "$(BLUE)Tagging image...$(NC)"
	docker tag mahavitaran-pole-management:latest ${DOCKER_USERNAME}/mahavitaran:latest
	@echo "$(GREEN)✓ Image tagged$(NC)"

docker-push: ## Push image to Docker Hub
	@echo "$(BLUE)Pushing image to Docker Hub...$(NC)"
	docker push ${DOCKER_USERNAME}/mahavitaran:latest
	@echo "$(GREEN)✓ Image pushed$(NC)"

docker-pull: ## Pull image from Docker Hub
	@echo "$(BLUE)Pulling image from Docker Hub...$(NC)"
	docker pull ${DOCKER_USERNAME}/mahavitaran:latest
	@echo "$(GREEN)✓ Image pulled$(NC)"

# Combined commands
all: clean install build ## Clean, install, and build
	@echo "$(GREEN)✓ All tasks complete$(NC)"

verify: lint test build ## Run all verification steps
	@echo "$(GREEN)✓ All verifications passed$(NC)"

docker-full: docker-clean docker-build docker-prod-bg ## Full Docker rebuild and start
	@echo "$(GREEN)✓ Docker environment ready$(NC)"

# Quick start commands
quick-start: install dev ## Quick start development (install + dev)

docker-quick-start: docker-build-dev docker-dev-bg ## Quick start with Docker

# Production deployment
deploy-build: ## Build and prepare for deployment
	@echo "$(BLUE)Building for deployment...$(NC)"
	npm ci
	npm run build
	@echo "$(GREEN)✓ Ready for deployment$(NC)"

deploy-docker: docker-build-prod docker-push ## Build and push Docker image
	@echo "$(GREEN)✓ Docker image deployed to registry$(NC)"

# Health checks
health-check: ## Check application health
	@echo "$(BLUE)Checking application health...$(NC)"
	@curl -f http://localhost/health || (echo "$(RED)✗ Health check failed$(NC)" && exit 1)
	@echo "$(GREEN)✓ Application is healthy$(NC)"

# Info commands
info: ## Show project information
	@echo "$(BLUE)Project: Mahavitaran Pole Management System$(NC)"
	@echo "Node version: $$(node --version)"
	@echo "npm version: $$(npm --version)"
	@echo "Docker version: $$(docker --version)"
	@echo "Docker Compose version: $$(docker-compose --version)"

docker-info: ## Show Docker information
	@echo "$(BLUE)Docker Images:$(NC)"
	@docker images | grep mahavitaran || echo "No images found"
	@echo ""
	@echo "$(BLUE)Docker Containers:$(NC)"
	@docker ps -a | grep mahavitaran || echo "No containers found"

# Maintenance
update-deps: ## Update dependencies
	@echo "$(BLUE)Updating dependencies...$(NC)"
	npm update
	@echo "$(GREEN)✓ Dependencies updated$(NC)"

check-updates: ## Check for dependency updates
	@echo "$(BLUE)Checking for updates...$(NC)"
	npm outdated

# CI/CD helpers
ci-install: ## Install dependencies for CI
	npm ci

ci-test: lint test ## Run CI tests
	@echo "$(GREEN)✓ CI tests passed$(NC)"

ci-build: ci-install ci-test build ## Full CI build
	@echo "$(GREEN)✓ CI build complete$(NC)"
