#!/bin/bash

# CampusFlow AWS EC2 Deployment Script
# Run this script on your EC2 instance after uploading files

set -e  # Exit on error

echo "=========================================="
echo "   CampusFlow EC2 Deployment Script"
echo "=========================================="
echo ""

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}→ $1${NC}"
}

# Check if running as root
if [ "$EUID" -eq 0 ]; then
    print_error "Please do not run this script as root"
    exit 1
fi

echo "Step 1: Updating system packages..."
sudo apt update && sudo apt upgrade -y
print_success "System updated"
echo ""

echo "Step 2: Installing Node.js 18.x..."
if ! command -v node &> /dev/null; then
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt install -y nodejs
    print_success "Node.js installed: $(node --version)"
else
    print_success "Node.js already installed: $(node --version)"
fi
echo ""

echo "Step 3: Installing Git..."
if ! command -v git &> /dev/null; then
    sudo apt install -y git
    print_success "Git installed: $(git --version)"
else
    print_success "Git already installed: $(git --version)"
fi
echo ""

echo "Step 4: Installing Docker..."
if ! command -v docker &> /dev/null; then
    print_info "Installing Docker dependencies..."
    sudo apt install -y apt-transport-https ca-certificates curl software-properties-common
    
    print_info "Adding Docker GPG key..."
    curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
    
    print_info "Adding Docker repository..."
    echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
    
    sudo apt update
    sudo apt install -y docker-ce docker-ce-cli containerd.io
    
    print_info "Adding user to docker group..."
    sudo usermod -aG docker $USER
    
    print_success "Docker installed: $(docker --version)"
    print_info "Please log out and back in for docker group changes to take effect"
else
    print_success "Docker already installed: $(docker --version)"
fi
echo ""

echo "Step 5: Installing Docker Compose..."
if ! command -v docker-compose &> /dev/null; then
    sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    sudo chmod +x /usr/local/bin/docker-compose
    print_success "Docker Compose installed: $(docker-compose --version)"
else
    print_success "Docker Compose already installed: $(docker-compose --version)"
fi
echo ""

echo "Step 6: Installing Nginx..."
if ! command -v nginx &> /dev/null; then
    sudo apt install -y nginx
    sudo systemctl start nginx
    sudo systemctl enable nginx
    print_success "Nginx installed and started"
else
    print_success "Nginx already installed"
fi
echo ""

echo "Step 7: Building Docker image..."
if [ -f "docker-compose.yml" ]; then
    print_info "Building CampusFlow application..."
    docker-compose build
    print_success "Docker image built successfully"
else
    print_error "docker-compose.yml not found in current directory"
    exit 1
fi
echo ""

echo "Step 8: Starting application..."
docker-compose up -d
print_success "Application started"
echo ""

echo "Step 9: Configuring Nginx..."
# Get the public IP
PUBLIC_IP=$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4)

# Create Nginx configuration
sudo tee /etc/nginx/sites-available/campusflow > /dev/null <<EOF
server {
    listen 80;
    server_name $PUBLIC_IP _;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
    }
}
EOF

# Enable site
if [ ! -f "/etc/nginx/sites-enabled/campusflow" ]; then
    sudo ln -s /etc/nginx/sites-available/campusflow /etc/nginx/sites-enabled/
fi

# Remove default site
if [ -f "/etc/nginx/sites-enabled/default" ]; then
    sudo rm /etc/nginx/sites-enabled/default
fi

# Test and reload Nginx
sudo nginx -t && sudo systemctl reload nginx
print_success "Nginx configured and reloaded"
echo ""

echo "Step 10: Checking deployment status..."
sleep 3
if docker-compose ps | grep -q "Up"; then
    print_success "Application is running!"
else
    print_error "Application failed to start. Check logs with: docker-compose logs"
    exit 1
fi
echo ""

echo "=========================================="
echo "   Deployment Complete! 🎉"
echo "=========================================="
echo ""
echo "Your CampusFlow application is now live!"
echo ""
echo "Access URL: http://$PUBLIC_IP"
echo ""
echo "Useful commands:"
echo "  - View logs:        docker-compose logs -f"
echo "  - Stop app:         docker-compose down"
echo "  - Restart app:      docker-compose restart"
echo "  - Check status:     docker-compose ps"
echo "  - Nginx status:     sudo systemctl status nginx"
echo ""
echo "Security tip: Update your security group to restrict SSH access to your IP only"
echo ""
