# 🚀 System Monitoring Dashboard v2.0

A real-time system monitoring dashboard built with Node.js, Express, and Chart.js. Works on Termux (Android) and cloud platforms.

![System Monitor](https://img.shields.io/badge/Version-2.0.0-success)
![Node.js](https://img.shields.io/badge/Node.js-≥14.0.0-green)
![License](https://img.shields.io/badge/License-MIT-blue)

## ✨ Features

- **Real-time Monitoring**: Live CPU and memory usage tracking
- **Beautiful Charts**: Interactive charts with Chart.js
- **Responsive Design**: Works on desktop and mobile
- **Multi-Platform**: Runs on Termux (Android) and cloud platforms
- **REST API**: JSON endpoints for integration
- **Health Checks**: Built-in monitoring endpoints
- **Modern UI**: Glassmorphism design with dark theme

## 🛠️ Tech Stack

- **Backend**: Node.js + Express
- **Frontend**: HTML5, CSS3, JavaScript + Chart.js
- **Platform**: Termux (Android) / Cloud (Render, Railway, etc.)
- **Monitoring**: OS module for system metrics

## 🚀 Quick Start

### Local Development (Termux)

```bash
# Install dependencies
pkg update && pkg upgrade
pkg install nodejs git -y

# Clone and setup
git clone https://github.com/yourusername/system-monitor.git
cd system-monitor
npm install

# Start the server
npm start
