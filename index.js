const mineflayer = require('mineflayer');
const http = require('http');

// This keeps Render's Web Service alive and running
http.createServer((req, res) => res.end('Bot is running!')).listen(process.env.PORT || 3000);

function createBot() {
    console.log('Attempting to connect bot to the server...');
    
    const bot = mineflayer.createBot({
        host: '162.55.80.246', 
        port: 14492,          
        username: 'ChunkyBot',
        version: '1.21' // Automatically detects server version
    });

    bot.on('spawn', () => {
        console.log('Bot successfully joined the server!');
    });

    bot.on('end', (reason) => {
        console.log(`Bot disconnected: ${reason}. Reconnecting in 10 seconds...`);
        setTimeout(createBot, 10000); 
    });

    bot.on('error', (err) => {
        console.error('CRITICAL ERROR ENCOUNTERED:', err);
    });
}

// Handle global exceptions to prevent silent freezing
process.on('uncaughtException', (err) => {
    console.error('Uncaught Exception:', err);
});

createBot();
