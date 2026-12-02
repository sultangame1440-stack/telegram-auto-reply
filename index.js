const { Bot } = require("grammy");

const bot = new Bot(process.env.BOT_TOKEN);

const replies = {
  "مرحبا": "أهلين ❤️",
  "كم عمرك": "22",
  "كيف حالك": "الحمد لله بخير"
};

bot.on("message:text", async (ctx) => {
  const message = ctx.message.text.trim();
  const reply = replies[message];
  if (reply) await ctx.reply(reply);
});

bot.start();
