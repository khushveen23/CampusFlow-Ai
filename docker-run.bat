@echo off
REM CampusFlow Docker Helper Script for Windows

if "%1"=="build" goto build
if "%1"=="run" goto run
if "%1"=="stop" goto stop
if "%1"=="dev" goto dev
if "%1"=="compose-up" goto compose-up
if "%1"=="compose-down" goto compose-down
if "%1"=="logs" goto logs
goto usage

:build
echo Building production Docker image...
docker build -t campusflow-app .
echo Build complete!
goto end

:run
echo Starting CampusFlow container...
docker run -d -p 3000:80 --name campusflow campusflow-app
echo CampusFlow is running at http://localhost:3000
goto end

:stop
echo Stopping CampusFlow container...
docker stop campusflow
docker rm campusflow
echo Container stopped and removed
goto end

:dev
echo Building development Docker image...
docker build -f Dockerfile.dev -t campusflow-dev .
echo Starting development server...
docker run -it -p 3000:3000 -v %cd%:/app -v /app/node_modules campusflow-dev
goto end

:compose-up
echo Starting with Docker Compose...
docker-compose up -d
echo CampusFlow is running at http://localhost:3000
goto end

:compose-down
echo Stopping Docker Compose services...
docker-compose down
echo Services stopped
goto end

:logs
echo Viewing logs...
docker logs -f campusflow
goto end

:usage
echo CampusFlow Docker Helper
echo.
echo Usage: docker-run.bat [command]
echo.
echo Commands:
echo   build         - Build production Docker image
echo   run           - Run production container
echo   stop          - Stop and remove container
echo   dev           - Run development server with hot-reload
echo   compose-up    - Start with Docker Compose (recommended)
echo   compose-down  - Stop Docker Compose services
echo   logs          - View container logs
echo.
echo Example: docker-run.bat compose-up

:end
