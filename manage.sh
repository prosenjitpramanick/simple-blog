#!/bin/bash

# Blog CRUD Docker Management Script

CMD=$1

function show_usage() {
    echo "Usage: ./manage.sh [build|up|down|restart|logs]"
    exit 1
}

case "$CMD" in
    build)
        echo "Building images..."
        docker compose build
        ;;
    up)
        echo "Starting containers..."
        docker compose up -d
        ;;
    down)
        echo "Stopping and removing containers..."
        docker compose down
        ;;
    restart)
        echo "Restarting containers..."
        docker compose down
        docker compose up -d
        ;;
    logs)
        docker compose logs -f
        ;;
    *)
        show_usage
        ;;
esac
