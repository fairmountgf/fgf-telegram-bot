// FGF Dispatch Telegram Bot
// Runs on Railway.app (free tier)
// Node.js 18+

const https = require('https');

const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://jnubjtbwsxmfdggkodwj.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;
const TMS_AGENT_URL = `${SUPABASE_URL}/functions/v1/tms-agent`;

// ── Telegram API helpers ─────────────────────────────────────
function telegramRequest(method, data) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(data);
    const options = {
      hostname: 'api.telegram.org',
      path: `/bot${TELEGRAM_TOKEN}/${method}`,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
      },
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

function sendMessage(chatId, text, parseMode = 'Markdown') {
  return telegramRequest('sendMessage', {
    chat_id: chatId,
    text,
    parse_mode: parseMode,
  });
}

function sendTyping(chatId) {
  return telegramRequest('sendChatAction', {
    chat_id: chatId,
    action: 'typing',
  });
}

// ── Call TMS Agent Edge Function ─────────────────────────────
function callTmsAgent(message, telegramUserId) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ message, telegram_user_id: telegramUserId });
    const url = new URL(TMS_AGENT_URL);
    const options = {
      hostname: url.hostname,
      path: url.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(body),
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'apikey': SUPABASE_ANON_KEY,
      },
    };
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => data += chunk);
      res.on('end', () => {
        try { resolve(JSON.parse(data)); }
        catch (e) { resolve({ reply: data }); }
      });
    });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

// ── Webhook handler ──────────────────────────────────────────
const http = require('http');

const server = http.createServer(async (req, res) => {
  if (req.method !== 'POST') {
    res.writeHead(200);
    res.end('FGF Bot OK');
    return;
  }

  let body = '';
  req.on('data', chunk => body += chunk);
  req.on('end', async () => {
    try {
      const update = JSON.parse(body);
      const msg = update.message || update.edited_message;
      if (!msg || !msg.text) {
        res.writeHead(200);
        res.end('OK');
        return;
      }

      const chatId = msg.chat.id;
      const telegramUserId = msg.from.id;
      const text = msg.text.trim();
      const firstName = msg.from.first_name || 'there';

      // /start command
      if (text === '/start') {
        await sendMessage(chatId,
          `👋 Hey ${firstName}! I'm the *FGF Dispatch Assistant*.\n\n` +
          `I can help you:\n` +
          `🔍 Find drivers near a pickup location\n` +
          `📤 Send load offers via SMS\n` +
          `📊 Check driver availability\n` +
          `📦 Create loads in the TMS\n\n` +
          `Just describe what you need in plain English!\n\n` +
          `*Examples:*\n` +
          `• _"Find me a driver in Houston TX for 1 pallet 880lbs to San Antonio"_\n` +
          `• _"Who's available within 50 miles of Dallas?"_\n` +
          `• _"Send load offer to FG-365 and FG-085"_\n\n` +
          `⚠️ First time? You need to link your TMS account.\nSend: \`/link your@email.com\``
        );
        res.writeHead(200);
        res.end('OK');
        return;
      }

      // /help command
      if (text === '/help') {
        await sendMessage(chatId,
          `*FGF Bot Commands:*\n\n` +
          `\`/start\` — Welcome message\n` +
          `\`/link email\` — Link your TMS account\n` +
          `\`/me\` — Show your TMS profile\n` +
          `\`/available Houston TX\` — Quick availability check\n` +
          `\`/help\` — This message\n\n` +
          `*Or just type naturally:*\n` +
          `_"Find driver Houston to Dallas 2 pallets"_\n` +
          `_"Send load offer to drivers I found"_\n` +
          `_"Who replied yes to my last offer?"_`
        );
        res.writeHead(200);
        res.end('OK');
        return;
      }

      // Show typing indicator
      await sendTyping(chatId);

      // Send to TMS Agent
      let reply;
      try {
const result = await callTmsAgent(text, telegramUserId.toString());
console.log('TMS Agent response:', JSON.stringify(result));
reply = result.reply || result.error || 'Something went wrong. Try again.';

      } catch (e) {
        console.error('Agent error:', e);
        reply = '⚠️ Connection error. The TMS might be busy. Try again in a moment.';
      }

      await sendMessage(chatId, reply);

    } catch (e) {
      console.error('Handler error:', e);
    }

    res.writeHead(200);
    res.end('OK');
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`FGF Bot server running on port ${PORT}`);

  // Set webhook
  if (process.env.RAILWAY_PUBLIC_DOMAIN) {
    const webhookUrl = `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`;
    telegramRequest('setWebhook', { url: webhookUrl })
      .then(r => console.log('Webhook set:', r.description))
      .catch(e => console.error('Webhook error:', e));
  }
});
