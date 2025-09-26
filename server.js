const express = require('express');
const os = require('os');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.static(path.join(__dirname, 'public')));
app.use('/chart.js', express.static(path.join(__dirname, 'node_modules/chart.js/dist/chart.min.js')));

// Enhanced system monitoring function (cloud + termux compatible)
function getSystemStats() {
    const totalMem = os.totalmem();
    const freeMem = os.freemem();
    const usedMem = totalMem - freeMem;
    
    // Safe CPU calculation for both Termux and Cloud
    let cpuUsage = 0;
    let loadAverage = [0, 0, 0];
    
    try {
        loadAverage = os.loadavg();
        const cpuCount = os.cpus().length || 1;
        cpuUsage = Math.min((loadAverage[0] / cpuCount) * 100, 100);
    } catch (error) {
        console.log('CPU calculation fallback:', error.message);
        // Fallback: simulate some activity for demo
        cpuUsage = Math.random() * 30 + 10;
    }
    
    // Safe memory calculation
    const memoryUsage = totalMem > 0 ? (usedMem / totalMem) * 100 : 0;
    
    // Get network interfaces for IP detection
    let localIP = '127.0.0.1';
    try {
        const interfaces = os.networkInterfaces();
        for (const name in interfaces) {
            for (const interface of interfaces[name]) {
                if (interface.family === 'IPv4' && !interface.internal) {
                    localIP = interface.address;
                    break;
                }
            }
        }
    } catch (error) {
        console.log('IP detection fallback');
    }
    
    return {
        cpuUsage: cpuUsage.toFixed(2),
        memoryUsage: memoryUsage.toFixed(2),
        freeMemory: (freeMem / 1024 / 1024 / 1024).toFixed(2),
        totalMemory: (totalMem / 1024 / 1024 / 1024).toFixed(2),
        usedMemory: (usedMem / 1024 / 1024 / 1024).toFixed(2),
        uptime: (os.uptime() / 3600).toFixed(2), // hours
        platform: `${os.platform()} (${process.env.NODE_ENV === 'production' ? 'Cloud' : 'Termux'})`,
        hostname: os.hostname(),
        architecture: os.arch(),
        nodeVersion: process.version,
        localIP: localIP,
        timestamp: new Date().toLocaleTimeString(),
        loadAverage: loadAverage.map(val => val.toFixed(2)),
        environment: process.env.NODE_ENV || 'development'
    };
}

// API Routes
app.get('/api/stats', (req, res) => {
    try {
        const stats = getSystemStats();
        res.json({
            success: true,
            data: stats,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

app.get('/api/health', (req, res) => {
    res.json({
        status: 'healthy',
        service: 'System Monitor',
        version: '2.0.0',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.get('/api/info', (req, res) => {
    res.json({
        service: 'Termux System Monitor',
        version: '2.0.0',
        endpoints: {
            stats: '/api/stats',
            health: '/api/health',
            info: '/api/info'
        },
        documentation: 'Check README.md on GitHub'
    });
});

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found',
        availableEndpoints: ['/', '/api/stats', '/api/health', '/api/info']
    });
});

// Error handler
app.use((error, req, res, next) => {
    console.error('Server Error:', error);
    res.status(500).json({
        success: false,
        error: 'Internal server error'
    });
});

// Start server
app.listen(PORT, () => {
    const stats = getSystemStats();
    console.log('🚀 ==========================================');
    console.log('📱  Termux System Monitor v2.0.0');
    console.log('🚀 ==========================================');
    console.log(`📍 Local:    http://localhost:${PORT}`);
    console.log(`🌐 Network:  http://${stats.localIP}:${PORT}`);
    console.log(`💻 Platform: ${stats.platform}`);
    console.log(`⚙️  Node.js:  ${stats.nodeVersion}`);
    console.log(`🏠 Hostname: ${stats.hostname}`);
    console.log('🚀 ==========================================');
    console.log('📊 API Endpoints:');
    console.log(`   📈 /api/stats  - System statistics`);
    console.log(`   ❤️  /api/health - Health check`);
    console.log(`   ℹ️  /api/info   - Service info`);
    console.log('🚀 ==========================================');
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down gracefully...');
    process.exit(0);
});

process.on('SIGTERM', () => {
    console.log('\n🛑 Received SIGTERM, shutting down...');
    process.exit(0);
});
