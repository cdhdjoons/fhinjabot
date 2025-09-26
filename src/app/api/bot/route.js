require('dotenv').config();
const { Bot } = require("grammy");

// Telegram 봇 토큰
const bot = new Bot(process.env.TELEGRAM_BOT_TOKEN);

// 봇 초기화
await bot.init();

// /start 명령어 처리
bot.command("start", async (ctx) => {
  const keyboard = {
    inline_keyboard: [
      [{ text: "🔘 Start Now", web_app: { url: "https://finja-chi.vercel.app" } }],  // 게임 링크 수정
      // [{ text: "💬 Telegram", url: "https://t.me/tradonai" }],
      [{ text: "🧵 Twitter (X)", url: "https://x.com/fhinjaai" }],
      [{ text: "🌐 Website", url: "https://www.fhinja.world" }],
      [{ text: "📄 Whitepaper", url: "https://fhinja-ai.gitbook.io/docs/" }],
    ],
  };

  const message = `
✦ Welcome to FHINJA!

You've just entered the AI-powered ninja dojo — where your FHINJA agent learns, evolves, and strikes the market with precision.

🔍 What you can do here:

✦ Create and train your AI ninja agent (“FHINJA”)
✦ Receive real-time token alerts & signal confidence
✦ Unlock skills and customize your FHINJA strategy
✦ Track your agent's performance, growth, and ranking
✦ Complete missions and climb the global leaderboard
✦ Earn $FHINJ rewards for performance and activity
✦ Connect your wallet and engage across BSC

🚀 This isn't just a bot.
It's your personal trading ninja — built to adapt, evolve, and win the market.

Train it. Evolve it. Strike the Market.
  `;

  const pngUrl = 'https://fhinjabot.vercel.app/fhinjapic.png';  // public 폴더에 있는 이미지 파일 경로

  // ✅ GIF + 메시지 + 버튼을 한 번에 보냄
  await ctx.replyWithPhoto(pngUrl, {
    caption: message,
    reply_markup: keyboard,
    parse_mode: "Markdown",
  });
});

// ✅ Vercel 서버리스 API로 실행
export async function POST(req) {
  try {
    const body = await req.json();
    await bot.handleUpdate(body);
    return new Response("OK", { status: 200 });
  } catch (error) {
    console.error("Bot Error:", error);
    return new Response("Error", { status: 500 });
  }
}

