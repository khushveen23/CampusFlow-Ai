# ✅ AWS EC2 Deployment Checklist

## Pre-Deployment

- [ ] AWS account created
- [ ] Credit/debit card verified
- [ ] Email confirmed
- [ ] Logged into AWS Console
- [ ] Selected region (US East recommended)

## EC2 Instance Setup

- [ ] Clicked "Launch Instance"
- [ ] Named instance: `campusflow-server`
- [ ] Selected Ubuntu 22.04 LTS
- [ ] Selected t2.micro (free tier)
- [ ] Created key pair: `campusflow-key.pem`
- [ ] Saved key pair file safely
- [ ] Configured security group:
  - [ ] SSH (port 22) - My IP
  - [ ] HTTP (port 80) - Anywhere
  - [ ] Custom TCP (port 3000) - Anywhere
- [ ] Launched instance
- [ ] Instance status: Running ✅
- [ ] Status checks: 2/2 passed ✅

## Connect to Server

- [ ] Noted Public IPv4 address: `_______________`
- [ ] Connected via EC2 Instance Connect (or SSH)
- [ ] Successfully logged in as ubuntu user

## Server Setup Commands

```bash
# Copy these commands to your EC2 terminal

# 1. Update system
sudo apt update && sudo apt upgrade -y

# 2. Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# 3. Install Git
sudo apt install -y git

# 4. Install Docker & Docker Compose
sudo apt install -y apt-transport-https ca-certificates curl software-properties-common
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
sudo usermod -aG docker ubuntu

# 5. Install Nginx
sudo apt install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# 6. Verify installations
node --version
npm --version
docker --version
docker-compose --version
nginx -v
```

- [ ] System updated
- [ ] Node.js installed
- [ ] Git installed
- [ ] Docker installed
- [ ] Docker Compose installed
- [ ] Nginx installed and running

## Upload Project Files

**Choose one method:**

### Method 1: Git (If you have GitHub)
```bash
cd ~
git clone YOUR_REPO_URL
cd campusflow-app
```
- [ ] Repository cloned

### Method 2: SCP Upload
*From your local computer:*
```bash
scp -i "path\to\campusflow-key.pem" -r campusflow-app ubuntu@YOUR_IP:~
```
- [ ] Files uploaded

## Deploy Application

### Using Docker:
```bash
cd ~/campusflow-app
docker-compose build
docker-compose up -d
docker-compose ps
```
- [ ] Docker image built
- [ ] Container running

### Configure Nginx:
```bash
sudo nano /etc/nginx/sites-available/campusflow
```

*Paste configuration, then:*
```bash
sudo ln -s /etc/nginx/sites-available/campusflow /etc/nginx/sites-enabled/
sudo rm /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```
- [ ] Nginx configured
- [ ] Configuration tested
- [ ] Nginx reloaded

## Test Deployment

- [ ] Opened browser
- [ ] Visited: `http://YOUR_PUBLIC_IP`
- [ ] Application loads successfully ✅
- [ ] Dashboard displays correctly
- [ ] Navigation works
- [ ] No console errors

## Post-Deployment

- [ ] Updated security group (SSH from My IP only)
- [ ] Enabled automatic updates
- [ ] Created AMI backup
- [ ] Set up billing alerts
- [ ] Documented Public IP: `_______________`

## Optional Enhancements

- [ ] Registered domain name
- [ ] Configured DNS A record
- [ ] Installed SSL certificate (HTTPS)
- [ ] Setup monitoring
- [ ] Configured auto-scaling

## Troubleshooting Checks

If something doesn't work:

- [ ] Instance is running (not stopped)
- [ ] Security group allows ports 22, 80, 3000
- [ ] Docker container is running: `docker-compose ps`
- [ ] Nginx is running: `sudo systemctl status nginx`
- [ ] Check logs: `docker-compose logs -f`
- [ ] Public IP hasn't changed

## Important Information

**Save this information:**

```
AWS Account Email: _____________________________
EC2 Instance ID: _______________________________
Public IP Address: _____________________________
Key Pair Location: _____________________________
Region: ________________________________________
Domain (if any): _______________________________
```

## Useful Commands Reference

```bash
# Check application status
docker-compose ps

# View logs
docker-compose logs -f

# Restart application
docker-compose restart

# Stop application
docker-compose down

# Check Nginx
sudo systemctl status nginx

# Restart Nginx
sudo systemctl restart nginx

# View Nginx logs
sudo tail -f /var/log/nginx/error.log

# Check running processes
pm2 status

# System resources
htop
df -h
free -h
```

## Emergency Contacts

- AWS Support: https://console.aws.amazon.com/support/
- AWS Free Tier FAQ: https://aws.amazon.com/free/free-tier-faqs/

---

**Deployment Date:** _____________________

**Deployed By:** _____________________

**Status:** ⬜ In Progress | ⬜ Completed | ⬜ Issues

**Notes:**
_____________________________________________
_____________________________________________
_____________________________________________
