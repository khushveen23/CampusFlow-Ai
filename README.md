# 🎓 CampusFlow - AI-Powered Student Dashboard

> An intelligent student operating system for managing classes, deadlines, attendance, and campus notifications.

![React](https://img.shields.io/badge/React-18.3.1-blue)
![Vite](https://img.shields.io/badge/Vite-6.0-purple)
![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 📊 **Real-time Attendance Tracking** - Monitor attendance percentages with safety alerts
- 📅 **Interactive Weekly Schedule** - Visual timetable with color-coded subjects
- 📋 **Smart Notices Hub** - Aggregated notifications from WhatsApp, Email, and Notice Boards
- ⏰ **Deadline Management** - Priority-based task tracking with due dates
- 💬 **AI CampusBot** - Intelligent assistant with full campus context
- 🎯 **Daily AI Brief** - Auto-generated daily priorities and action items
- 🎨 **Modern UI** - Clean, responsive design with smooth animations

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Access at: http://localhost:3000

### Docker Deployment

```bash
# Using Docker Compose (Recommended)
docker-compose up -d

# Or build and run manually
docker build -t campusflow-app .
docker run -d -p 3000:80 campusflow-app
```

## 🌐 Deploy to Cloud

### Vercel (Easiest - FREE!)

1. Fork this repository
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Deploy! 🎉

See [VERCEL_DEPLOYMENT_GUIDE.md](VERCEL_DEPLOYMENT_GUIDE.md) for detailed steps.

### AWS EC2

Full deployment guide available in [AWS_DEPLOYMENT_GUIDE.md](AWS_DEPLOYMENT_GUIDE.md)

## 🏗️ Tech Stack

- **Frontend:** React 18 + Vite
- **Styling:** Inline CSS (no dependencies)
- **AI Integration:** Anthropic Claude API
- **Deployment:** Docker, Vercel, AWS EC2
- **Server:** Nginx (production)

## 📁 Project Structure

```
campusflow-app/
├── src/
│   ├── main.jsx           # App entry point
│   ├── App.jsx            # Root component
│   └── CampusFlow.jsx     # Main application
├── public/                # Static assets
├── Dockerfile             # Production build
├── Dockerfile.dev         # Development build
├── docker-compose.yml     # Docker orchestration
├── vercel.json           # Vercel configuration
├── package.json          # Dependencies
└── vite.config.js        # Vite configuration
```

## 🎨 Screenshots

### Dashboard
- Live attendance statistics
- AI-generated daily brief
- Today's class schedule
- Urgent notifications

### Schedule View
- Weekly timetable grid
- Color-coded subjects
- Lecture/Lab differentiation

### CampusBot
- Natural language queries
- Context-aware responses
- Quick action buttons

## 🔧 Configuration

### Environment Variables (Optional)

Create `.env` file:

```env
VITE_API_BASE_URL=your_api_url
VITE_ANTHROPIC_API_KEY=your_api_key
```

### Port Configuration

Default: `3000`

Change in `vite.config.js`:
```javascript
server: {
  port: YOUR_PORT
}
```

## 📚 Documentation

- [Vercel Deployment Guide](VERCEL_DEPLOYMENT_GUIDE.md) - Deploy to Vercel (5 minutes)
- [AWS Deployment Guide](AWS_DEPLOYMENT_GUIDE.md) - Deploy to AWS EC2 (complete guide)
- [Docker Setup Guide](DOCKER_SETUP.md) - Docker installation and usage
- [Deployment Checklist](DEPLOYMENT_CHECKLIST.md) - Step-by-step checklist

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

Built with ❤️ for students

## 🙏 Acknowledgments

- React Team for the amazing framework
- Anthropic for Claude AI API
- Vercel for hosting platform

---

**⭐ Star this repo if you find it helpful!**
