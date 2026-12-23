#!/bin/bash

# Docker build script for Freelancer Portfolio
# Keep infrastructure-specific overrides in scripts/docker-build.local.sh (gitignored)

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

if [ -f "$PROJECT_ROOT/.env" ]; then
    set -a
    # shellcheck disable=SC1091
    . "$PROJECT_ROOT/.env"
    set +a
fi

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Default values
ENABLE_I18N=${VITE_ENABLE_I18N:-true}
ENABLE_PROFILING=${VITE_ENABLE_PROFILING:-false}
APP_NAME=${VITE_APP_NAME:-"Freelancer Portfolio"}
SITE_NAME=${VITE_SITE_NAME:-"$APP_NAME"}
SITE_TITLE=${VITE_SITE_TITLE:-"$APP_NAME"}
SITE_AUTHOR=${VITE_SITE_AUTHOR:-"Zoe Parker"}
SITE_URL=${VITE_SITE_URL:-"https://your-domain.com"}
SITE_DESC=${VITE_SITE_DESC:-"Professional Freelancer Portfolio"}
SITE_KEYWORDS=${VITE_SITE_KEYWORDS:-"freelancer, developer, portfolio"}
OG_TITLE=${VITE_OG_TITLE:-"$SITE_TITLE"}
OG_DESC=${VITE_OG_DESC:-"$SITE_DESC"}
OG_IMAGE=${VITE_OG_IMAGE:-"https://your-domain.com/og/portfolio-og.png"}
OG_TYPE=${VITE_OG_TYPE:-"website"}
TWITTER_TITLE=${VITE_TWITTER_TITLE:-"$OG_TITLE"}
TWITTER_DESC=${VITE_TWITTER_DESC:-"$OG_DESC"}
TWITTER_IMAGE=${VITE_TWITTER_IMAGE:-"$OG_IMAGE"}
TWITTER_CARD=${VITE_TWITTER_CARD:-"summary_large_image"}
APP_VERSION=${VITE_APP_VERSION:-"1.0.0"}

# Docker registry settings
REGISTRY=${DOCKER_REGISTRY:-"docker.io"}
NAMESPACE=${DOCKER_NAMESPACE:-"your-username"}
IMAGE_NAME=${DOCKER_IMAGE_NAME:-"freelancer-portfolio"}
TAG=${DOCKER_TAG:-"latest"}
LOCAL_IMAGE_NAME="freelancer-portfolio:latest"
DOCKER_COMPOSE_CMD=()

print_usage() {
    echo -e "${BLUE}Docker Build Script for Freelancer Portfolio${NC}"
    echo ""
    echo "Usage: $0 [COMMAND] [OPTIONS]"
    echo ""
    echo "Commands:"
    echo "  build-dev     Build development image"
    echo "  build-prod    Build production image"
    echo "  push-prod     Push production image"
    echo "  run-dev       Run development container"
    echo "  run-prod      Run production container"
    echo "  stop          Stop all containers"
    echo "  clean         Remove all containers and images"
    echo "  logs          Show container logs"
    echo ""
    echo "Environment Variables:"
    echo "  VITE_ENABLE_I18N      Enable internationalization (default: true)"
    echo "  VITE_ENABLE_PROFILING Enable profiling (default: false)"
    echo "  VITE_APP_NAME         Application name (default: 'Freelancer Portfolio')"
    echo "  VITE_APP_VERSION      Application version (default: '1.0.0')"
    echo ""
    echo "Registry Variables:"
    echo "  DOCKER_REGISTRY       Docker registry URL (default: docker.io)"
    echo "  DOCKER_NAMESPACE      Docker namespace/username (default: your-username)"
    echo "  DOCKER_IMAGE_NAME     Image name (default: freelancer-portfolio)"
    echo "  DOCKER_TAG            Image tag (default: latest)"
    echo ""
    echo "Examples:"
    echo "  $0 build-prod"
    echo "  VITE_ENABLE_PROFILING=true $0 build-dev"
    echo "  $0 run-prod"
    echo "  DOCKER_NAMESPACE=myusername $0 push-prod"
    echo "  DOCKER_NAMESPACE=myusername DOCKER_TAG=v1.0.0 $0 push-prod"
}

print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker is not installed or not in PATH"
        exit 1
    fi

    if command -v docker-compose &> /dev/null; then
        DOCKER_COMPOSE_CMD=(docker-compose)
    elif docker compose version >/dev/null 2>&1; then
        DOCKER_COMPOSE_CMD=(docker compose)
    else
        print_error "Docker Compose is not installed or not in PATH"
        exit 1
    fi
}

build_dev() {
    print_info "Building development image..."
    print_info "Configuration:"
    print_info "  - I18N: $ENABLE_I18N"
    print_info "  - Profiling: $ENABLE_PROFILING"
    print_info "  - App Name: $APP_NAME"
    print_info "  - Version: $APP_VERSION"

    VITE_ENABLE_I18N=$ENABLE_I18N \
    VITE_ENABLE_PROFILING=$ENABLE_PROFILING \
    VITE_APP_NAME="$APP_NAME" \
    VITE_APP_VERSION=$APP_VERSION \
    "${DOCKER_COMPOSE_CMD[@]}" --profile dev build freelancer-portfolio-dev

    print_success "Development image built successfully!"
}

build_prod() {
    print_info "Building production image..."
    print_info "Configuration:"
    print_info "  - I18N: $ENABLE_I18N"
    print_info "  - Profiling: $ENABLE_PROFILING"
    print_info "  - App Name: $APP_NAME"
    print_info "  - Version: $APP_VERSION"

    VITE_ENABLE_I18N=$ENABLE_I18N \
    VITE_ENABLE_PROFILING=$ENABLE_PROFILING \
    VITE_APP_NAME="$APP_NAME" \
    VITE_APP_VERSION=$APP_VERSION \
    "${DOCKER_COMPOSE_CMD[@]}" --profile prod build freelancer-portfolio

    print_success "Production image built successfully!"
}

push_prod() {
      # Check if buildx is available for multi-platform builds
      local full_image_name="${REGISTRY}/${NAMESPACE}/${IMAGE_NAME}:${TAG}"

      if [[ "$NAMESPACE" == "your-username" ]]; then
          print_error "Set DOCKER_NAMESPACE before pushing a production image"
          exit 1
      fi

      if ! docker image inspect "$LOCAL_IMAGE_NAME" >/dev/null 2>&1; then
          print_warning "Local production image not found. Building it first..."
          build_prod
      fi

      docker tag "$LOCAL_IMAGE_NAME" "$full_image_name"

      if docker buildx version >/dev/null 2>&1; then
          print_info "Using Docker Buildx for multi-platform build..."

          # Create builder if it doesn't exist
          if ! docker buildx inspect multiplatform-builder >/dev/null 2>&1; then
              print_info "Creating multi-platform builder..."
              docker buildx create --name multiplatform-builder --use
          else
              docker buildx use multiplatform-builder
          fi

          # Build for multiple platforms
          docker buildx build \
              --platform linux/amd64,linux/arm64 \
              --build-arg VITE_ENABLE_I18N=$ENABLE_I18N \
              --build-arg VITE_ENABLE_PROFILING=$ENABLE_PROFILING \
              --build-arg VITE_APP_NAME="$APP_NAME" \
              --build-arg VITE_SITE_NAME="$SITE_NAME" \
              --build-arg VITE_SITE_TITLE="$SITE_TITLE" \
              --build-arg VITE_SITE_AUTHOR="$SITE_AUTHOR" \
              --build-arg VITE_SITE_URL="$SITE_URL" \
              --build-arg VITE_SITE_DESC="$SITE_DESC" \
              --build-arg VITE_SITE_KEYWORDS="$SITE_KEYWORDS" \
              --build-arg VITE_OG_TITLE="$OG_TITLE" \
              --build-arg VITE_OG_DESC="$OG_DESC" \
              --build-arg VITE_OG_IMAGE="$OG_IMAGE" \
              --build-arg VITE_OG_TYPE="$OG_TYPE" \
              --build-arg VITE_TWITTER_TITLE="$TWITTER_TITLE" \
              --build-arg VITE_TWITTER_DESC="$TWITTER_DESC" \
              --build-arg VITE_TWITTER_IMAGE="$TWITTER_IMAGE" \
              --build-arg VITE_TWITTER_CARD="$TWITTER_CARD" \
              --build-arg VITE_APP_VERSION=$APP_VERSION \
              --build-arg VITE_DEV_MODE=false \
              --target production \
              --tag "$full_image_name" \
              --push \
              .

          print_success "Multi-platform image pushed as: $full_image_name"
      else
          print_warning "Docker Buildx not available, pushing a single-platform image instead..."
          docker push "$full_image_name"
          print_success "Image pushed as: $full_image_name"
      fi
}

run_dev() {
    print_info "Starting development container..."

    VITE_ENABLE_I18N=$ENABLE_I18N \
    VITE_ENABLE_PROFILING=$ENABLE_PROFILING \
    VITE_APP_NAME="$APP_NAME" \
    VITE_APP_VERSION=$APP_VERSION \
    "${DOCKER_COMPOSE_CMD[@]}" --profile dev up -d freelancer-portfolio-dev

    print_success "Development container started!"
    print_info "Application available at: http://localhost:3000"
}

run_prod() {
    print_info "Starting production container..."

    VITE_ENABLE_I18N=$ENABLE_I18N \
    VITE_ENABLE_PROFILING=$ENABLE_PROFILING \
    VITE_APP_NAME="$APP_NAME" \
    VITE_APP_VERSION=$APP_VERSION \
    "${DOCKER_COMPOSE_CMD[@]}" --profile prod up -d freelancer-portfolio

    print_success "Production container started!"
    print_info "Application available at: http://localhost"
}

stop_containers() {
    print_info "Stopping all containers..."
    "${DOCKER_COMPOSE_CMD[@]}" --profile dev --profile prod down
    print_success "All containers stopped!"
}

clean_all() {
    print_warning "This will remove all containers and images. Are you sure? (y/N)"
    read -r response
    if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
        print_info "Cleaning up..."
        "${DOCKER_COMPOSE_CMD[@]}" --profile dev --profile prod down --rmi all --volumes --remove-orphans
        print_success "Cleanup completed!"
    else
        print_info "Cleanup cancelled."
    fi
}

show_logs() {
    print_info "Showing container logs..."
    "${DOCKER_COMPOSE_CMD[@]}" --profile dev --profile prod logs -f
}

# Main script logic
case "$1" in
    build-dev)
        check_docker
        build_dev
        ;;
    build-prod)
        check_docker
        build_prod
        ;;
    push-prod)
        check_docker
        push_prod
        ;;
    run-dev)
        check_docker
        run_dev
        ;;
    run-prod)
        check_docker
        run_prod
        ;;
    stop)
        check_docker
        stop_containers
        ;;
    clean)
        check_docker
        clean_all
        ;;
    logs)
        check_docker
        show_logs
        ;;
    *)
        print_usage
        exit 1
        ;;
esac
