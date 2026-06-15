# Docker Setup Guide for CampusFlow

## ⚠️ Prerequisites

Docker is currently **not installed** on your system. Follow these steps to set it up.

## 📥 Installing Docker

### Windows Installation

1. **Download Docker Desktop:**
   - Visit: https://www.docker.com/products/docker-desktop
   - Download Docker Desktop for Windows
   - Minimum requirements: Windows 10 64-bit (Pro, Enterprise, or Education) or Windows 11

2. **Install Docker Desktop:**
   - Run the installer
   - Follow the installation wizard
   - Enable WSL 2 when prompted (recommended)
   - Restart your computer when installation completes

3. **Verify Installation:**
   ```bash
   docker --version
   docker-compose --version
   ```

### Alternative: Docker Toolbox (Older Windows)

If you have Windows 10 Home or an older version:
- Download Docker Toolbox: https://github.com/docker/toolbox/releases
- This uses VirtualBox instead of Hyper-V

## 🚀 Quick Start (After Docker Installation)

### Option 1: Docker Compose (Easiest)

```bash
# Navigate to the project directory
cd "e:\Downloads new\projects_work\campusflow-app"

# Start the application
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the application
docker-compose down
```

Access at: **http://localhost:3000**

### Option 2: Using Helper Scripts

**Windows:**
```bash
docker-run.bat compose-up
```

**Linux/Mac:**
```bash
chmod +x docker-run.sh
./docker-run.sh compose-up
```

### Option 3: Manual Docker Commands

```bash
# Build the image
docker build -t campusflow-app .

# Run the container
docker run -d -p 3000:80 --name campusflow campusflow-app

# View logs
docker logs -f campusflow

# Stop and remove
docker stop campusflow
docker rm campusflow
```

## 🛠️ Development Mode

For development with hot-reloading:

```bash
# Using helper script (Windows)
docker-run.bat dev

# Or manually
docker build -f Dockerfile.dev -t campusflow-dev .
docker run -it -p 3000:3000 -v ${PWD}:/app -v /app/node_modules campusflow-dev
```

## 📁 Docker Files Created

| File | Purpose |
|------|---------|
| `Dockerfile` | Multi-stage production build with Nginx |
| `Dockerfile.dev` | Development build with hot-reloading |
| `docker-compose.yml` | Orchestration configuration |
| `nginx.conf` | Nginx server configuration |
| `.dockerignore` | Files to exclude from build |
| `docker-run.sh` | Helper script (Linux/Mac) |
| `docker-run.bat` | Helper script (Windows) |

## 🔍 Useful Docker Commands

```bash
# List running containers
docker ps

# List all containers (including stopped)
docker ps -a

# View logs
docker logs -f campusflow

# Execute command in container
docker exec -it campusflow sh

# Remove all stopped containers
docker container prune

# Remove unused images
docker image prune

# View container resource usage
docker stats campusflow
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Change port in docker-compose.yml
ports:
  - "8080:80"  # Use 8080 instead of 3000
```

### Container Won't Start
```bash
# Check logs
docker logs campusflow

# Rebuild without cache
docker build --no-cache -t campusflow-app .
```

### Permission Denied (Linux/Mac)
```bash
# Make script executable
chmod +x docker-run.sh

# Run with sudo if needed
sudo docker-compose up -d
```

## 🌐 Without Docker

If you don't want to use Docker, you can run the app locally:

```bash
npm install
npm run dev
```

## 📚 Next Steps

1. Install Docker Desktop
2. Restart your computer
3. Open terminal and navigate to this directory
4. Run: `docker-compose up -d`
5. Open browser to: http://localhost:3000

## 🆘 Support

- Docker Documentation: https://docs.docker.com/
- Docker Desktop Issues: https://github.com/docker/for-win/issues
- CampusFlow Issues: Contact your development team
