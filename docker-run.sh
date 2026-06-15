#!/bin/bash

# CampusFlow Docker Helper Script

case "$1" in
  build)
    echo "🔨 Building production Docker image..."
    docker build -t campusflow-app .
    echo "✅ Build complete!"
    ;;
  
  run)
    echo "🚀 Starting CampusFlow container..."
    docker run -d -p 3000:80 --name campusflow campusflow-app
    echo "✅ CampusFlow is running at http://localhost:3000"
    ;;
  
  stop)
    echo "🛑 Stopping CampusFlow container..."
    docker stop campusflow
    docker rm campusflow
    echo "✅ Container stopped and removed"
    ;;
  
  dev)
    echo "🔨 Building development Docker image..."
    docker build -f Dockerfile.dev -t campusflow-dev .
    echo "🚀 Starting development server..."
    docker run -it -p 3000:3000 -v $(pwd):/app -v /app/node_modules campusflow-dev
    ;;
  
  compose-up)
    echo "🚀 Starting with Docker Compose..."
    docker-compose up -d
    echo "✅ CampusFlow is running at http://localhost:3000"
    ;;
  
  compose-down)
    echo "🛑 Stopping Docker Compose services..."
    docker-compose down
    echo "✅ Services stopped"
    ;;
  
  logs)
    echo "📋 Viewing logs..."
    docker logs -f campusflow
    ;;
  
  *)
    echo "CampusFlow Docker Helper"
    echo ""
    echo "Usage: ./docker-run.sh [command]"
    echo ""
    echo "Commands:"
    echo "  build         - Build production Docker image"
    echo "  run           - Run production container"
    echo "  stop          - Stop and remove container"
    echo "  dev           - Run development server with hot-reload"
    echo "  compose-up    - Start with Docker Compose (recommended)"
    echo "  compose-down  - Stop Docker Compose services"
    echo "  logs          - View container logs"
    echo ""
    echo "Example: ./docker-run.sh compose-up"
    ;;
esac
