// Cloudflare Worker that receives Telegram updates and responds.
const TELEGRAM_TOKEN = 'YOUR_TELEGRAM_BOT_TOKEN'; // Replace with your token
const TELEGRAM_API = `https://api.telegram.org/bot${TELEGRAM_TOKEN}`;

async function handleRequest(request) {
  const url = new URL(request.url);
  const path = url.pathname;

  // Webhook endpoint: Telegram sends updates here
  if (path === '/webhook' && request.method === 'POST') {
    const update = await request.json();
    const message = update?.message?.text;
    const chatId = update?.message?.chat?.id;

    if (message && chatId) {
      // Send a simple echo message (just a greeting for now)
      await fetch(`${TELEGRAM_API}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: 'Hello! I am TradeMind Lite. Send me a screenshot of your trade, and I will analyze it.'
        })
      });
    }
    return new Response('OK', { status: 200 });
  }

  return new Response('Not found', { status: 404 });
}

// Cloudflare Workers use the "fetch" event listener
addEventListener('fetch', event => {
  event.respondWith(handleRequest(event.request));
});
