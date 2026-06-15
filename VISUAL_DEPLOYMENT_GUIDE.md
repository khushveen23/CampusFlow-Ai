# 📸 Visual Step-by-Step AWS Deployment Guide

## 🎯 Overview
This guide walks you through deploying CampusFlow to AWS EC2 with screenshots descriptions.

---

## Part 1: AWS Account Creation (15 minutes)

### Screenshot 1: AWS Homepage
**What you see:** Blue navigation bar with "Sign In to the Console" button  
**What to do:**
1. Go to https://aws.amazon.com/
2. Click **"Create an AWS Account"** (top right, orange button)

### Screenshot 2: Account Information
**What you see:** Form asking for email and password  
**What to fill:**
- Root user email address: `your-email@example.com`
- AWS account name: `CampusFlow`
- Create a strong password
- Click **"Continue"**

### Screenshot 3: Contact Information
**What you see:** Form with personal details  
**What to fill:**
- Account type: Select **"Personal"**
- Full name: Your name
- Phone number: Your number
- Country: Your country
- Address, City, State, ZIP
- Click **"Continue"**

### Screenshot 4: Payment Information
**What you see:** Credit card form  
**What to do:**
- Enter credit/debit card details
- AWS charges $1-2 for verification (refunded later)
- Accept terms and click **"Continue"**

### Screenshot 5: Identity Verification
**What you see:** Phone verification screen  
**What to do:**
- Enter your phone number
- Choose **"Text message (SMS)"** or **"Voice call"**
- Enter the 4-digit code you receive
- Click **"Continue"**

### Screenshot 6: Support Plan
**What you see:** Three support plan options  
**What to choose:**
- Select **"Basic Support - Free"**
- Click **"Complete sign up"**

### Screenshot 7: Account Created
**What you see:** Success message  
**What to do:**
- Check your email for confirmation
- Click the link in email
- Wait 5-10 minutes for account activation

---

## Part 2: Launching EC2 Instance (10 minutes)

### Screenshot 8: AWS Management Console
**What you see:** Dashboard with many service icons  
**What to do:**
1. Click the search bar at top
2. Type **"EC2"**
3. Click **"EC2"** under Services

### Screenshot 9: EC2 Dashboard
**What you see:** EC2 dashboard with "Launch instance" button  
**What to check:**
- Look at top-right corner: Should show region (e.g., "N. Virginia")
- If not, click it and select **"US East (N. Virginia)"**

**What to do:**
- Click **"Launch instance"** (big orange button)

### Screenshot 10: Launch Instance - Name
**What you see:** "Name and tags" section  
**What to fill:**
- Name: `campusflow-server`
- Leave tags as default
- Scroll down

### Screenshot 11: Application and OS Images
**What you see:** Multiple OS options with logos  
**What to select:**
- Find **"Ubuntu"** 
- Make sure it shows **"Ubuntu Server 22.04 LTS"**
- Should have **"Free tier eligible"** green badge
- Architecture: **"64-bit (x86)"**
- Leave other settings as default

### Screenshot 12: Instance Type
**What you see:** Dropdown menu with instance sizes  
**What to select:**
- Should show **"t2.micro"** by default
- Must have **"Free tier eligible"** badge
- Shows: 1 vCPU, 1 GiB Memory
- Leave as is

### Screenshot 13: Key Pair (Login)
**What you see:** Dropdown that says "Select key pair" or "Create new key pair"  
**What to do:**
1. Click **"Create new key pair"**
2. A popup appears

**In the popup:**
- Key pair name: `campusflow-key`
- Key pair type: **RSA** (selected)
- Private key file format: 
  - Windows users: Select **".pem"**
  - Mac/Linux users: Select **".pem"**
- Click **"Create key pair"**

**IMPORTANT:** 
- File downloads automatically (campusflow-key.pem)
- Move it to safe location: `C:\Users\YourName\.ssh\`
- You cannot download this again!

### Screenshot 14: Network Settings
**What you see:** Network configuration section  
**What to do:**
1. Click **"Edit"** button on the right

**Then configure:**

**Firewall (security groups):**
- Create security group: Selected ✓
- Security group name: `campusflow-sg` (or auto-generated)
- Description: Auto-filled

**Inbound Security Group Rules:**

**Rule 1 (already there):**
- Type: **SSH**
- Source type: **My IP** (shows your current IP)

**Add Rule 2:**
- Click **"Add security group rule"**
- Type: **HTTP**
- Source type: **Anywhere** (0.0.0.0/0)

**Add Rule 3:**
- Click **"Add security group rule"** again
- Type: **Custom TCP**
- Port range: **3000**
- Source type: **Anywhere** (0.0.0.0/0)

### Screenshot 15: Configure Storage
**What you see:** Storage configuration  
**What to check:**
- Volume: 1 x **8 GiB gp3**
- Should show **"Free tier eligible"**
- Leave as default

### Screenshot 16: Advanced Details
**What you see:** Collapsed "Advanced details" section  
**What to do:**
- Leave collapsed (don't click it)
- Scroll to bottom

### Screenshot 17: Summary Panel
**What you see:** Right sidebar showing summary  
**What to check:**
- Number of instances: **1**
- AMI: Ubuntu Server 22.04 LTS
- Instance type: t2.micro
- Key pair: campusflow-key

**What to do:**
- Click **"Launch instance"** (orange button at bottom)

### Screenshot 18: Launch Status
**What you see:** Green success banner  
**Message:** "Successfully initiated launch of instance i-xxxxxxxxxxxx"  
**What to do:**
- Click **"View all instances"**

### Screenshot 19: Instances List
**What you see:** Table with your instance  
**What to check:**
- Instance ID: i-xxxxxxxxxxxx
- Instance state: **"Pending"** → wait → **"Running"** ✓
- Status check: **"Initializing"** → wait 2-3 mins → **"2/2 checks passed"** ✓

**What to note:**
- Write down **Public IPv4 address** (e.g., 54.123.45.67)
- This is your server's address!

---

## Part 3: Connecting to Your Server (5 minutes)

### Screenshot 20: Connect Button
**What you see:** Instance selected with checkbox  
**What to do:**
- Click **"Connect"** button at top (next to "Actions")

### Screenshot 21: Connect Methods
**What you see:** Four tabs showing different connection methods  
**What to select:**
- Click **"EC2 Instance Connect"** tab
- User name: Shows **"ubuntu"**
- Click **"Connect"** button (orange)

### Screenshot 22: Browser Terminal
**What you see:** Black terminal window in browser  
**What you see:**
```
ubuntu@ip-172-31-12-34:~$
```

**Congratulations! You're connected to your server!** 🎉

---

## Part 4: Setting Up the Server (15 minutes)

### In the Terminal (Screenshot 23)

**Copy and paste these commands one by one:**

```bash
# Update system
sudo apt update && sudo apt upgrade -y
```

**What you see:** Lots of text scrolling, wait 2-3 minutes

```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs
```

**What you see:** Installation progress

```bash
# Verify Node.js
node --version
npm --version
```

**What you should see:**
```
v18.19.0
9.2.0
```

```bash
# Install Git
sudo apt install -y git
git --version
```

**What you should see:** `git version 2.34.1`

```bash
# Install Docker
sudo apt install -y apt-transport-https ca-certificates curl software-properties-common
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg
echo "deb [arch=amd64 signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt update
sudo apt install -y docker-ce docker-ce-cli containerd.io
```

**What you see:** Docker installation (takes 2-3 minutes)

```bash
# Install Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

```bash
# Add user to docker group
sudo usermod -aG docker ubuntu
```

**Important:** Log out and back in:
```bash
exit
```

**Then reconnect via EC2 Instance Connect (Screenshot 21 steps again)**

```bash
# Verify Docker
docker --version
docker-compose --version
```

**What you should see:**
```
Docker version 24.x.x
Docker Compose version 2.x.x
```

```bash
# Install Nginx
sudo apt install -y nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

**Verification:** In your browser, visit `http://YOUR_PUBLIC_IP`  
**What you should see:** Default Nginx welcome page ✓

---

## Part 5: Uploading Your Project (10 minutes)

### Method A: Using Command Line (Screenshot 24)

**Open NEW PowerShell on your LOCAL computer (not EC2):**

```powershell
# Navigate to your project
cd "e:\Downloads new\projects_work"

# Upload to EC2 (replace YOUR_IP with your actual IP)
scp -i "C:\Users\YourName\.ssh\campusflow-key.pem" -r campusflow-app ubuntu@YOUR_IP:~
```

**What you see:** File transfer progress (may take 2-5 minutes)

**What you should see:**
```
package.json                100%  623   5.2KB/s
index.html                  100%  412   3.4KB/s
...
```

### Method B: Using FileZilla (Visual Alternative)

**Screenshot 25: FileZilla Setup**
1. Download FileZilla: https://filezilla-project.org/
2. Install and open

**Screenshot 26: FileZilla Site Manager**
- File → Site Manager → New Site
- Protocol: **SFTP**
- Host: Your EC2 Public IP
- Port: **22**
- Logon Type: **Key file**
- User: **ubuntu**
- Key file: Browse to `campusflow-key.pem`
- Click **Connect**

**Screenshot 27: FileZilla Transfer**
- Left panel: Your local files
- Navigate to: `e:\Downloads new\projects_work\campusflow-app`
- Right panel: EC2 server (should show `/home/ubuntu`)
- Drag `campusflow-app` folder from left to right
- Wait for transfer to complete

---

## Part 6: Deploying the Application (10 minutes)

### Back in EC2 Terminal (Screenshot 28)

```bash
# Navigate to project
cd ~/campusflow-app

# Check files are there
ls -la
```

**What you should see:**
```
drwxr-xr-x  package.json
drwxr-xr-x  docker-compose.yml
drwxr-xr-x  Dockerfile
drwxr-xr-x  src
...
```

```bash
# Build Docker image
docker-compose build
```

**What you see:** Build progress (takes 3-5 minutes)

```bash
# Start application
docker-compose up -d
```

**What you should see:**
```
Creating network "campusflow-app_default" with the default driver
Creating campusflow-app_campusflow_1 ... done
```

```bash
# Check if running
docker-compose ps
```

**What you should see:**
```
Name                    State    Ports
campusflow-app...       Up       0.0.0.0:3000->80/tcp
```

---

## Part 7: Configure Nginx (5 minutes)

### Screenshot 29: Create Nginx Config

```bash
# Create configuration file
sudo nano /etc/nginx/sites-available/campusflow
```

**What you see:** Empty text editor

**Paste this (replace YOUR_PUBLIC_IP):**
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
    }
}
```

**How to save:**
- Press `Ctrl + O` (save)
- Press `Enter` (confirm)
- Press `Ctrl + X` (exit)

```bash
# Enable the site
sudo ln -s /etc/nginx/sites-available/campusflow /etc/nginx/sites-enabled/

# Remove default
sudo rm /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t
```

**What you should see:**
```
nginx: configuration file /etc/nginx/nginx.conf test is successful
```

```bash
# Reload Nginx
sudo systemctl reload nginx
```

---

## Part 8: Access Your Application! (Screenshot 30)

### Open Your Browser

**What to do:**
1. Open Chrome/Firefox/Edge
2. Type in address bar: `http://YOUR_PUBLIC_IP`
3. Press Enter

**What you should see:**
- 🎉 **Your CampusFlow Dashboard!**
- Dashboard with student information
- Sidebar navigation
- AI Daily Brief
- Today's classes

**If you see this - CONGRATULATIONS! You've successfully deployed to AWS!** ✅

---

## Part 9: Testing Everything Works

### Screenshot 31: Testing Features

**Click through:**
- ✓ Dashboard - Shows correctly
- ✓ My Schedule - Calendar displays
- ✓ CampusBot - Chat interface loads
- ✓ Notices - List appears
- ✓ Deadlines - Tasks show
- ✓ Attendance - Stats visible

**Everything works? Perfect!** 🎊

---

## Troubleshooting Screenshots

### Problem 1: Can't Connect to Instance (Screenshot 32)

**What you see:** "Connection timed out"

**Solution:**
1. Go to EC2 Dashboard
2. Click on your instance
3. Click "Security" tab
4. Click security group link
5. Click "Edit inbound rules"
6. Check SSH rule allows your IP
7. Add your current IP if needed

### Problem 2: Application Not Loading (Screenshot 33)

**What you see:** Browser shows "Can't reach this site"

**Solution:**
```bash
# Check if docker is running
docker-compose ps

# If not running, start it
docker-compose up -d

# Check logs for errors
docker-compose logs -f
```

### Problem 3: Nginx Error (Screenshot 34)

**What you see:** Nginx default page instead of app

**Solution:**
```bash
# Check Nginx status
sudo systemctl status nginx

# Check configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx
```

---

## 📋 Summary Checklist

After following this guide, you should have:

- ✅ AWS account created
- ✅ EC2 instance running
- ✅ Connected to server via terminal
- ✅ Node.js, Docker, Nginx installed
- ✅ Project files uploaded
- ✅ Application running in Docker
- ✅ Nginx configured as reverse proxy
- ✅ Application accessible at http://YOUR_IP

---

## 🎓 You Did It!

**You've successfully:**
1. Created an AWS account
2. Launched a cloud server
3. Configured Linux environment
4. Deployed a full-stack application
5. Set up web server (Nginx)
6. Made your app publicly accessible

**Share your app:**  
`http://YOUR_PUBLIC_IP`

---

**Need help?** Refer to the detailed `AWS_DEPLOYMENT_GUIDE.md` for commands and troubleshooting!
