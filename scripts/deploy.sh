#!/bin/bash

# ClanForge Deployment Script
# This script helps deploy ClanForge to various platforms

set -e

echo "🎮 ClanForge Deployment Script"
echo "=============================="

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Pre-deployment checks
pre_deployment_checks() {
    print_status "Running pre-deployment checks..."
    
    # Check Node.js version
    if command_exists node; then
        NODE_VERSION=$(node -v | cut -d'v' -f2)
        REQUIRED_VERSION="18.0.0"
        if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" = "$REQUIRED_VERSION" ]; then
            print_success "Node.js version $NODE_VERSION is compatible"
        else
            print_error "Node.js version $NODE_VERSION is too old. Please upgrade to 18+"
            exit 1
        fi
    else
        print_error "Node.js is not installed"
        exit 1
    fi
    
    # Check pnpm
    if command_exists pnpm; then
        print_success "pnpm is installed"
    else
        print_warning "pnpm is not installed. Installing..."
        npm install -g pnpm
    fi
    
    # Install dependencies
    print_status "Installing dependencies..."
    pnpm install
    
    # Run type check
    print_status "Running TypeScript type check..."
    pnpm type-check
    
    # Run linting
    print_status "Running ESLint..."
    pnpm lint
    
    # Build the application
    print_status "Building application..."
    pnpm build
    
    print_success "Pre-deployment checks passed!"
}

# Deploy to Vercel
deploy_vercel() {
    print_status "Deploying to Vercel..."
    
    if command_exists vercel; then
        vercel --prod
        print_success "Deployed to Vercel successfully!"
    else
        print_error "Vercel CLI is not installed. Install it with: npm i -g vercel"
        exit 1
    fi
}

# Deploy using Docker
deploy_docker() {
    print_status "Building Docker image..."
    docker build -t clanforge .
    
    print_status "Running Docker container..."
    docker run -d -p 3000:3000 --name clanforge-app clanforge
    
    print_success "Application is running in Docker on port 3000"
    print_status "Access it at: http://localhost:3000"
}

# Deploy using Docker Compose
deploy_docker_compose() {
    print_status "Deploying with Docker Compose..."
    docker-compose up -d --build
    
    print_success "Application is running with Docker Compose"
    print_status "Access it at: http://localhost:3000"
}

# Main menu
show_menu() {
    echo ""
    echo "Select deployment option:"
    echo "1) Pre-deployment checks only"
    echo "2) Deploy to Vercel"
    echo "3) Deploy with Docker"
    echo "4) Deploy with Docker Compose"
    echo "5) Build for production"
    echo "6) Exit"
    echo ""
    read -p "Enter your choice [1-6]: " choice
}

# Main script
main() {
    case $1 in
        "checks")
            pre_deployment_checks
            ;;
        "vercel")
            pre_deployment_checks
            deploy_vercel
            ;;
        "docker")
            deploy_docker
            ;;
        "compose")
            deploy_docker_compose
            ;;
        "build")
            pre_deployment_checks
            ;;
        *)
            show_menu
            case $choice in
                1)
                    pre_deployment_checks
                    ;;
                2)
                    pre_deployment_checks
                    deploy_vercel
                    ;;
                3)
                    deploy_docker
                    ;;
                4)
                    deploy_docker_compose
                    ;;
                5)
                    pre_deployment_checks
                    ;;
                6)
                    print_status "Goodbye!"
                    exit 0
                    ;;
                *)
                    print_error "Invalid option. Please try again."
                    main
                    ;;
            esac
            ;;
    esac
}

# Run main function with arguments
main "$@"
