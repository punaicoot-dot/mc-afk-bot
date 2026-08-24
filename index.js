const mineflayer = require('mineflayer');

function createBot() {
    const bot = mineflayer.createBot({
        host: '162.55.80.246', // Put your server IP here
        port: 14492,                  // Put your server port here (Default is 25565)
        username: 'ChunkyBot',
        version: false                // Automatically detects server version
    });

    bot.on('spawn', () => {
        console.log('Bot successfully joined the server!');
    });

    bot.on('end', (reason) => {
        console.log(`Bot disconnected: ${reason}. Reconnecting in 10 seconds...`);
        setTimeout(createBot, 10000); // Automatically reconnects if kicked
    });

    bot.on('error', (err) => {
        console.log(`Error encountered: ${err.message}`);
    });
}

createBot();
