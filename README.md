# SysMan - System Management Tool

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi)](https://fastapi.tiangolo.com/)
[![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker)](https://www.docker.com/)

A modern, macOS-inspired web-based system management tool for Arch Linux. Combines the best features of Cockpit and Webmin with a beautiful, intuitive interface.

![SysMan Preview](docs/preview.png)

## ✨ Features

### Core System Management
- **Real-time Dashboard** - CPU, memory, disk, and network metrics with beautiful charts
- **Service Management** - Start, stop, and monitor systemd services
- **Storage Management** - Disk usage, partitions, and mount points
- **Network Configuration** - Interfaces, firewall, and bandwidth monitoring
- **User Management** - User accounts, groups, and SSH keys
- **Package Management** - Pacman integration with update notifications

### Advanced Features
- **Web Server Management** - Apache/Nginx virtual hosts and SSL certificates
- **Database Management** - MySQL/MariaDB & PostgreSQL administration
- **File Manager** - Full web-based file browser with drag & drop
- **Firewall Management** - Visual rule builder for nftables/iptables
- **Container Management** - Docker/Podman container administration
- **Task Scheduler** - Visual cron job editor
- **Backup & Restore** - Automated backup with multiple destinations

### Design
- **macOS Tahoe Aesthetic** - Glassmorphism, smooth animations, calm colors
- **Responsive Design** - Works on desktop and mobile
- **Dark/Light Mode** - Automatic theme switching
- **Internationalization** - Multi-language support (EN, ES, FR, DE, ZH, JA)

## 🚀 Quick Start

### Prerequisites
- Docker & Docker Compose
- Arch Linux system

### Installation

```bash
# Clone the repository
git clone https://github.com/irfancode/SysMan.git
cd SysMan

# Copy environment file
cp .env.example .env

# Edit .env with your settings
nano .env

# Start all services
docker-compose up -d

# Access SysMan
open http://localhost:3000
```

### Development

```bash
# Start development environment
docker-compose -f docker-compose.dev.yml up

# Frontend only
cd frontend && npm run dev

# Backend only
cd backend && python -m app.main
```

## 🏗️ Architecture

### Frontend
- **React 18** + TypeScript
- **Vite** for fast builds
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Recharts** for data visualization
- **i18next** for internationalization

### Backend
- **FastAPI** (Python 3.11+)
- **PostgreSQL** for data storage
- **Redis** for caching & pub/sub
- **WebSocket** for real-time updates
- **PAM** for authentication

### Security
- JWT token-based authentication
- PAM integration for Linux auth
- OAuth support (Google, GitHub)
- Rate limiting & CSRF protection
- Input validation & sanitization

## 📚 Documentation

- [Installation Guide](docs/installation.md)
- [User Manual](docs/user-manual.md)
- [API Documentation](docs/api.md)
- [Development Guide](docs/development.md)
- [Contributing](CONTRIBUTING.md)

## 🧪 Testing

```bash
# Run all tests
docker-compose -f docker-compose.test.yml up

# Frontend tests
cd frontend && npm test

# Backend tests
cd backend && pytest
```

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by [Cockpit](https://cockpit-project.org/) and [Webmin](https://www.webmin.com/)
- macOS design language by Apple
- Built with love for the Arch Linux community

## 📞 Support

- GitHub Issues: [https://github.com/irfancode/SysMan/issues](https://github.com/irfancode/SysMan/issues)
- Discussions: [https://github.com/irfancode/SysMan/discussions](https://github.com/irfancode/SysMan/discussions)

---

Made with ❤️ by [Irfan Shaikh](https://github.com/irfancode)
