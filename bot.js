require('dotenv').config();
const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET,
  socketMode: true,
  appToken: process.env.SLACK_APP_TOKEN,
});

// Respond to the /hello slash command
app.command('/hello', async ({ command, ack, respond }) => {
  await ack();
  await respond(`Hello, <@${command.user_id}>! I'm your Slack bot.`);
});

// Log and respond to any message in channels the bot is in
app.message(async ({ message, say }) => {
  if (message.subtype) return; // skip system messages (joins, leaves, etc.)

  console.log(`[message] user=${message.user} text="${message.text}"`);

  if (message.text && message.text.toLowerCase().includes('hello')) {
    await say(`Hey <@${message.user}>! You said hello — hi back!`);
  }
});

// Log every message event for the Events API objective
app.event('message', async ({ event }) => {
  if (event.subtype) return;
  console.log(`[event] channel=${event.channel} user=${event.user} ts=${event.ts}`);
});

(async () => {
  const port = process.env.PORT || 3000;
  await app.start(port);
  console.log(`Slack bot is running on port ${port}`);
})();
