const mineflayer = require('mineflayer');

function startBot() {
  const bot = mineflayer.createBot({
    host: 'yashuop.play.hosting',
    port: 25565,
    username: 'AFKBot123',
    version: false
  });

  bot.on('spawn', () => {
    console.log('Bot joined!');
  });

  // AFK movement
  setInterval(() => {
    if (bot.entity) {
      bot.setControlState('jump', true);
      setTimeout(() => bot.setControlState('jump', false), 500);
    }
  }, 30000);

  bot.on('kicked', (reason) => {
    console.log('Kicked:', reason);
  });

  bot.on('error', (err) => {
    console.log('Error:', err);
  });

  // 🔥 Auto reconnect logic
  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting in 5 seconds...');
    setTimeout(startBot, 5000);
  });
}

startBot();