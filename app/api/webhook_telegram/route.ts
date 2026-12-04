import { NextResponse, NextRequest } from "next/server";
import { logger } from "../../logger/logger";

//

import { webhookCallback } from "grammy";
import { startBot } from "@/app/module/telegram/telegramBot";

//
export const POST = async (req: NextRequest) => {
  try {
    const secretToken = process.env.TELEGRAM_WEBHOOK_SECRET;

    console.log("secret token ", secretToken);

    if (!secretToken) {
      logger("error", `error secret token is empty`);
      return;
    }

    const handlerUpdate = webhookCallback(startBot(), "std/http", {
      secretToken,
    });

    return await handlerUpdate(req);
  } catch (error: unknown) {
    logger(
      "error",
      `error webhook route ${error instanceof Error ? error.message : error}`,
    );
    return NextResponse.json(
      {
        success: "false",
        data: [],
        message: "error webhook route",
      },
      { status: 404 },
    );
  }
};
