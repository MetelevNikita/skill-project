import { Bot } from "grammy";
import { logger } from "./app/logger/logger";


//

import { getYouGileKey } from "./app/module/yougile/authYouGile";
import { startYouGileWebhook } from "./app/module/yougile/youGileWebhook";


//
 async function telegramBot(url: string): Promise<void> {
  try {
    const { startBot } = await import("./app/module/telegram/telegramBot");
    const bot = startBot() as Bot;

    const secret_token = process.env.TELEGRAM_WEBHOOK_SECRET

    if (!secret_token) {
      logger('error', `error empty secret token`)
    }

    await bot.api.setWebhook(url, {
      secret_token: secret_token,
      drop_pending_updates: true,
      allowed_updates: ['message', 'callback_query']
    });
    const info = await bot.api.getWebhookInfo();

    if (!info) {
      logger("error", `webhook not work, start again`);
      return;
    }

    logger("info", `webhool is ready to work ${info.url}`);
  } catch (error: unknown) {
    logger(
      "error",
      `error start tgBot - ${error instanceof Error ? error.message : error}`,
    );
    throw error
  }
}








export async function register(): Promise<void> {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    console.log("start with nodejs");

    // tg BOT webhook

    const webhookUrl = process.env.WEBHOOK_URL;

    if (!webhookUrl) {
      logger("error", "Error! webhook url is empty");
      process.exit(1);
    }


    await telegramBot(`${webhookUrl}/api/webhook_telegram`);

    // yougile
    const login = process.env.YG_LOGIN as string
    const password = process.env.YG_PASSWORD as string
    const companyName = process.env.YG_COMPANY as string



    if (!login || !password || !companyName) {
      logger('error', 'not require var (login, password, companyName)')
      throw new Error('not require var (login, password, companyName)')
    }

     
    await getYouGileKey(login, password, companyName)
    await startYouGileWebhook()

  }

  if (process.env.NEXT_RUNTIME === "edge") {
    console.log("start with edge");
  }

  console.log("start with other mode");
  return;
}
