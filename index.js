const mineflayer = require('mineflayer');
const http = require('http');

// سيرفر ويب بسيط لضمان استمرار الخدمة على Render
http.createServer((req, res) => {
    res.write("Clan Craft Bot is Online!");
    res.end();
}).listen(3000);

const bot = mineflayer.createBot({
    host: 'clancraftisgreat.falixsrv.me', 
    port: 25565,
    username: 'Mahdi_AFK', 
    version: '1.21.1'
});

bot.on('login', () => console.log('✅ البوت دخل السيرفر بنجاح!'));
bot.on('kicked', (reason) => console.log('❌ طرد البوت: ' + reason));
bot.on('error', (err) => console.log('⚠️ خطأ: ' + err));

bot.on('end', () => {
    console.log('🔄 البوت خرج، جاري إعادة المحاولة...');
    setTimeout(() => { process.exit(); }, 10000);
});

