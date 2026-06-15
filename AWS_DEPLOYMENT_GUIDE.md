# 🚀 Complete AWS EC2 Deployment Guide for Beginners

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [AWS Account Setup](#aws-account-setup)
3. [Create EC2 Instance](#create-ec2-instance)
4. [Connect to EC2 Instance](#connect-to-ec2-instance)
5. [Setup Server Environment](#setup-server-environment)
6. [Deploy CampusFlow Application](#deploy-campusflow-application)
7. [Configure Domain (Optional)](#configure-domain-optional)
8. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### What You Need:
- ✅ Credit/Debit card (for AWS account verification - free tier available)
- ✅ Email address
- ✅ Phone number
- ✅ Your CampusFlow project files

### Cost Estimate:
- **Free Tier**: First 12 months free (750 hours/month of t2.micro instance)
- **After Free Tier**: ~$8-10/month for small instance

---

## AWS Account Setup

### Step 1: Create AWS Account

1. **Go to AWS Website:**
   - Visit: https://aws.amazon.com/
   - Click **"Create an AWS Account"**

2. **Fill in Account Details:**
   ```
   Root user email address: your-email@example.com
   AWS account name: CampusFlow (or any name)
   ```

3. **Create Password:**
   - Use a strong password (save it securely!)

4. **Contact Information:**
   - Choose "Personal" account type
   - Fill in your name, phone number, and address

5. **Payment Information:**
   - Enter credit/debit card details
   - AWS will charge $1-2 for verification (refunded)

6. **Identity Verification:**
   - Receive a call/SMS with a verification code
   - Enter the code on the screen

7. **Select Support Plan:**
   - Choose **"Basic Support - Free"**

8. **Complete Sign Up:**
   - Wait for confirmation email
   - Click the link to activate your account

### Step 2: Sign In to AWS Console

1. Go to: https://console.aws.amazon.com/
2. Enter your email and password
3. You'll see the **AWS Management Console**

---

## Create EC2 Instance

### Step 1: Navigate to EC2

1. In AWS Console, search for **"EC2"** in the top search bar
2. Click **"EC2"** under Services
3. Make sure you're in your preferred region (top-right corner)
   - Recommended: **US East (N. Virginia)** or closest to your users

### Step 2: Launch Instance

1. Click **"Launch Instance"** (orange button)

2. **Name and Tags:**
   ```
   Name: campusflow-server
   ```

3. **Choose an Amazon Machine Image (AMI):**
   - Select: **Ubuntu Server 22.04 LTS (Free tier eligible)**
   - Architecture: **64-bit (x86)**

4. **Choose Instance Type:**
   - Select: **t2.micro** (Free tier eligible)
   - 1 vCPU, 1 GB RAM

5. **Key Pair (Login):**
   - Click **"Create new key pair"**
   - Key pair name: `campusflow-key`
   - Key pair type: **RSA**
   - Private key format: **`.pem`** (for Mac/Linux) or **`.ppk`** (for Windows with PuTTY)
   - Click **"Create key pair"**
   - **IMPORTANT:** Save the downloaded file safely - you can't download it again!
   - Move it to a safe location (e.g., `C:\Users\YourName\.ssh\campusflow-key.pem`)

6. **Network Settings:**
   - Click **"Edit"**
   - **Allow SSH traffic from:** Your IP (automatic)
   - Click **"Add security group rule"**
   - **Type:** HTTP
   - **Port:** 80
   - **Source:** Anywhere (0.0.0.0/0)
   - Click **"Add security group rule"** again
   - **Type:** Custom TCP
   - **Port:** 3000
   - **Source:** Anywhere (0.0.0.0/0)

7. **Configure Storage:**
   - Keep default: **8 GB gp3** (Free tier eligible)

8. **Advanced Details:**
   - Skip this (keep defaults)

9. **Summary:**
   - Review your settings
   - Click **"Launch instance"** (orange button)

10. **Wait for Launch:**
    - You'll see "Successfully initiated launch of instance"
    - Click **"View all instances"**

### Step 3: Instance Status

- Wait 2-3 minutes for **Instance State** to show **"Running"**
- **Status Check** should show **"2/2 checks passed"**

---

## Connect to EC2 Instance

### Method 1: Using AWS Browser Console (Easiest for Beginners)

1. **In EC2 Dashboard:**
   - Select your instance (checkbox)
   - Click **"Connect"** button (top)

2. **Connect Using EC2 Instance Connect:**
   - Click **"EC2 Instance Connect"** tab
   - User name: `ubuntu` (default)
   - Click **"Connect"** (orange button)

3. **Terminal Opens:**
   - You'll see a black terminal screen
   - You're now connected to your server! 🎉

### Method 2: Using Windows PowerShell/CMD

1. **Find Your Instance IP:**
   - In EC2 Dashboard, note your **Public IPv4 address**
   - Example: `54.123.45.67`

2. **Set Key File Permissions (PowerShell as Administrator):**
   ```powershell
   icacls "C:\path\to\campusflow-key.pem" /inheritance:r
   icacls "C:\path\to\campusflow-key.pem" /grant:r "%username%:R"
   ```

3. **Connect via SSH:**
   ```bash
   ssh -i "C:\path\to\campusflow-key.pem" ubuntu@YOUR_PUBLIC_IP
   ```
   - Replace `YOUR_PUBLIC_IP` with your actual IP
   - Type `yes` when asked about authenticity

### Method 3: Using PuTTY (Windows)

1. **Download PuTTY:** https://www.putty.org/
2. **Convert .pem to .ppk:**
   - Use PuTTYgen (comes with PuTTY)
   - Load your .pem file
   - Save private key as .ppk
3. **Connect:**
   - Host Name: `ubuntu@YOUR_PUBLIC_IP`
   - Port: 22
   - Connection → SSH → Auth: Browse and select .ppk file
   - Click **Open**

---

## Setup Server Environment

**Copy and paste these commands one by one into your EC2 terminal:**

### Step 1: Update System

```bash
sudo apt update
sudo apt upgrade -y
```
*Wait 2-3 minutes for updates to complete*

### Step 2: Install Node.js

```bash
# Install Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Verify installation
node --version
npm --version
```
*You should see: v18.x.x and npm version*

### Step 3: Install Git

```bash
sudo apt install -y git

# Verify
git --version
```

### Step 4: Install Docker (Optional - if using Docker deployment)

```bash
# Install Docker
sudo apt install -y apt-transport-https ca-certificates curl software-properties-common
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io

# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Add user to docker group
sudo usermod -aG docker ubuntu

# Verify
docker --version
docker-compose --version
```
*Log out and back in for docker group to take effect*

### Step 5: Install Nginx (Reverse Proxy)

```bash
sudo apt install -y nginx

# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Check status
sudo systemctl status nginx
```
*Press 'q' to exit status view*

---

## Deploy CampusFlow Application

### Method A: Deploy with Docker (Recommended)

#### Step 1: Upload Your Project Files

**Option 1: Using Git (If you have GitHub)**

```bash
cd ~
git clone YOUR_GITHUB_REPO_URL
cd campusflow-app
```

**Option 2: Using SCP from Your Local Machine**

*Open a NEW terminal/PowerShell on your LOCAL computer (not EC2):*

```bash
# Navigate to your project folder
cd "e:\Downloads new\projects_work"

# Upload to EC2
scp -i "C:\path\to\campusflow-key.pem" -r campusflow-app ubuntu@YOUR_PUBLIC_IP:~
```

**Option 3: Manual File Creation (For Small Projects)**

```bash
# Create directory
mkdir -p ~/campusflow-app
cd ~/campusflow-app

# Copy files manually using nano editor (explained in next steps)
```

#### Step 2: Build and Run with Docker

```bash
cd ~/campusflow-app

# Build the image
docker-compose build

# Start the application
docker-compose up -d

# Check if running
docker-compose ps
docker-compose logs -f
```
*Press Ctrl+C to stop viewing logs*

#### Step 3: Configure Nginx as Reverse Proxy

```bash
# Create Nginx configuration
sudo nano /etc/nginx/sites-available/campusflow
```

*Paste this configuration:*

```nginx
server {
    listen 80;
    server_name YOUR_PUBLIC_IP;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

*Save: Ctrl+O, Enter, Ctrl+X*

```bash
# Enable the site
sudo ln -s /etc/nginx/sites-available/campusflow /etc/nginx/sites-enabled/

# Remove default site
sudo rm /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

# Reload Nginx
sudo systemctl reload nginx
```

### Method B: Deploy Without Docker (Node.js Only)

#### Step 1: Upload and Install

```bash
cd ~/campusflow-app

# Install dependencies
npm install

# Build production version
npm run build
```

#### Step 2: Install PM2 (Process Manager)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Install serve to serve static files
sudo npm install -g serve
```

#### Step 3: Start Application with PM2

```bash
# Serve the built files
pm2 start "serve -s dist -l 3000" --name campusflow

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
# Copy and run the command it outputs
```

#### Step 4: Configure Nginx (Same as Docker Method)

*Follow Step 3 from Docker method above*

---

## Access Your Application

### Step 1: Get Your Public IP

- Go to EC2 Dashboard
- Find your **Public IPv4 address**
- Example: `54.123.45.67`

### Step 2: Open in Browser

- Visit: `http://YOUR_PUBLIC_IP`
- You should see your CampusFlow application! 🎉

---

## Configure Domain (Optional)

### If You Have a Domain Name:

#### Step 1: Add DNS Records

In your domain registrar (GoDaddy, Namecheap, etc.):

1. Create an **A Record:**
   - Name: `@` (or `campusflow`)
   - Value: Your EC2 Public IP
   - TTL: 3600

#### Step 2: Update Nginx Configuration

```bash
sudo nano /etc/nginx/sites-available/campusflow
```

Change:
```nginx
server_name YOUR_PUBLIC_IP;
```

To:
```nginx
server_name your-domain.com www.your-domain.com;
```

*Save and reload:*
```bash
sudo nginx -t
sudo systemctl reload nginx
```

#### Step 3: Install SSL Certificate (HTTPS)

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Get certificate
sudo certbot --nginx -d your-domain.com -d www.your-domain.com

# Follow prompts and enter your email
```

Your site is now accessible at: `https://your-domain.com` 🔒

---

## Useful Commands

### Check Application Status

```bash
# Docker
docker-compose ps
docker-compose logs -f

# PM2
pm2 status
pm2 logs campusflow
pm2 monit
```

### Restart Application

```bash
# Docker
docker-compose restart

# PM2
pm2 restart campusflow
```

### Stop Application

```bash
# Docker
docker-compose down

# PM2
pm2 stop campusflow
```

### Update Application

```bash
cd ~/campusflow-app

# Pull latest code
git pull

# Docker
docker-compose down
docker-compose build
docker-compose up -d

# PM2
npm run build
pm2 restart campusflow
```

### Check Nginx

```bash
# Status
sudo systemctl status nginx

# Test configuration
sudo nginx -t

# Restart
sudo systemctl restart nginx

# View logs
sudo tail -f /var/log/nginx/error.log
```

---

## Troubleshooting

### Can't Connect to EC2

**Problem:** SSH connection timeout

**Solution:**
1. Check Security Group allows SSH (port 22) from your IP
2. Verify instance is running
3. Check you're using correct key file
4. Verify public IP hasn't changed (restart changes IP)

### Application Not Loading

**Problem:** Browser shows "Can't connect"

**Solution:**
1. Check security group allows HTTP (port 80) and port 3000
2. Verify application is running: `docker-compose ps` or `pm2 status`
3. Check Nginx status: `sudo systemctl status nginx`
4. View logs: `docker-compose logs` or `pm2 logs`

### Port Already in Use

**Problem:** Error: "Port 3000 is already in use"

**Solution:**
```bash
# Find process using port 3000
sudo lsof -i :3000

# Kill the process
sudo kill -9 PROCESS_ID

# Or restart the instance
sudo reboot
```

### Out of Memory

**Problem:** Application crashes with memory errors

**Solution:**
```bash
# Add swap space
sudo fallocate -l 1G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile

# Make permanent
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

### Docker Permission Denied

**Problem:** "permission denied while trying to connect to Docker daemon"

**Solution:**
```bash
# Add user to docker group
sudo usermod -aG docker ubuntu

# Log out and back in
exit
# Then reconnect via SSH
```

---

## Security Best Practices

### 1. Update Security Group Rules

After deployment, restrict SSH access:

1. Go to EC2 → Security Groups
2. Edit inbound rules
3. Change SSH source from "0.0.0.0/0" to "My IP"

### 2. Enable Automatic Updates

```bash
sudo apt install -y unattended-upgrades
sudo dpkg-reconfigure -plow unattended-upgrades
```

### 3. Setup Firewall

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### 4. Regular Backups

Create AMI (Amazon Machine Image) of your instance:
1. EC2 Dashboard → Instances
2. Select instance → Actions → Image and templates → Create image

---

## Cost Management

### Monitor Spending

1. AWS Console → Billing Dashboard
2. Set up billing alerts:
   - Create alarm for $5, $10 spending

### Stop Instance When Not Needed

```bash
# From AWS Console
EC2 → Instances → Select → Instance State → Stop
```

**Note:** Stopping instance = no charges for compute, but storage charges apply (~$1/month)

---

## Next Steps

✅ Application deployed successfully!

**Consider:**
1. Setup monitoring (CloudWatch)
2. Configure automatic backups
3. Setup CI/CD pipeline
4. Add database if needed
5. Configure CDN (CloudFront)

---

## 📞 Support Resources

- AWS Free Tier: https://aws.amazon.com/free/
- AWS Documentation: https://docs.aws.amazon.com/
- EC2 User Guide: https://docs.aws.amazon.com/ec2/
- Nginx Documentation: https://nginx.org/en/docs/
- Docker Documentation: https://docs.docker.com/

---

**🎉 Congratulations! Your CampusFlow app is live on AWS EC2!**

Share your app: `http://YOUR_PUBLIC_IP`
