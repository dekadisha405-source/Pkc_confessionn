export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const { message } = req.body || {};
  if (!message) return res.status(400).json({ ok: false });

  const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: process.env.TELEGRAM_CHAT_ID,
      text: "💌 New Confession:\n\n" + message
    })
  });

  const data = await r.json();
  return res.status(data.ok ? 200 : 500).json({ ok: data.ok });
}
