require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  ChannelType,
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// حط ايدي الكاتجوري
const categoryId = "1505752476949807275";

client.on("messageCreate", async (message) => {

  if (message.author.bot) return;

  // أمر البث
  if (message.content.startsWith("!live")) {

    const args = message.content.split(" ");
    const link = args[1];

    if (!link) {
      return message.reply("حط رابط البث");
    }

    // إنشاء روم جديد
    const channel = await message.guild.channels.create({
      name: `🔴-${message.author.username}`,
      type: ChannelType.GuildText,
      parent: categoryId,
    });

    // إرسال رسالة داخل الروم
    await channel.send(`
🔴 بث مباشر الآن

👤 الستريمر: ${message.author.username}

🎥 الرابط:
${link}
    `);

    // رد للشخص
    message.reply(`تم إنشاء روم البث ${channel}`);
  }

  // إنهاء البث
  if (message.content === "!end") {

    const roomName = `🔴-${message.author.username}`;

    const room = message.guild.channels.cache.find(
      c => c.name === roomName
    );

    if (room) {
      await room.delete();
      message.reply("تم حذف روم البث");
    }
  }

});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.login(process.env.TOKEN);
