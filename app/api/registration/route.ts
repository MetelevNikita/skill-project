import { prisma } from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/app/logger/logger";
import { Bot, InlineKeyboard } from "grammy";

//

import { createHashPassword } from "@/app/lib/hashPassword";

const adminKeyboard = new InlineKeyboard()
  .text("Согласовать", "agreed_admin")
  .text("Отклонить", "disagreed_admin");

export const POST = async (req: NextRequest): Promise<NextResponse> => {
  try {
    const bot = globalThis.telegramBot as Bot;

    const adminGroup = process.env.ADMIN_GROUP;
    const coordinationGroup = process.env.COORD_GROUP;

    if (!adminGroup || !coordinationGroup) {
      throw new Error(
        `Error, not avvaible env data admin od coordination group id`,
      );
    }

    //

    const { fio, email, telegramId, password } = await req.json();

    const hashPassword = createHashPassword(password);
    console.log(hashPassword);

    // проверка подписи на бота

    try {
      await bot.api.sendMessage(telegramId, "Проверочное сообщение");
    } catch (error: unknown) {
      logger("error", `user ${fio} не подписан на бота`);
      return NextResponse.json({
        success: false,
        message: `user not success telegram bot ${error instanceof Error ? error.message : error}`,
        data: null,
      });
    }

    logger("log", `user ${fio} ${email} is availble bot, continue...`);

    // const newUser = await prisma.user.create({
    //   data: {
    //     fio,
    //     email,
    //     telegramId,
    //     password: createHashPassword(password)
    //   }
    // })
    //

    //bot
    //
    //
    //
    //

    try {
      await bot.api.sendMessage(
        adminGroup,
        `🆕 <b>Новый пользователь</b>\n\n` +
          `👤 <b>Имя:</b> ${fio}\n` +
          `📧 <b>Email:</b> ${email}\n\n` +
          `⏳ <i>Подтвердите аккаунт, чтобы пользователь смог войти в систему.</i>\n\n` +
          `<i>Дата регистрации - ${new Date().toLocaleDateString("RU-ru").toString()}</i>`,
        {
          parse_mode: "HTML",
          reply_markup: adminKeyboard,
        },
      );
    } catch (error) {
      logger("error", `Error resend message admin group`);
      throw error;
    }

    try {
      await bot.api.sendMessage(
        telegramId,
        `🆕 <b>вы успешно зарегестрировались на сервисе Skill</b>\n\n` +
          `⏳ ${fio} ${email} ваш аккаунт находится на модерации\n\n` +
          `Ответ по согласования придет вам сообщением`,
        {
          parse_mode: "HTML",
        },
      );
    } catch (error: unknown) {
      logger("error", `Error resend message author`);
      throw error;
    }

    return NextResponse.json({
      success: true,
      message: "user was created",
      data: "",
    });
  } catch (error: unknown) {
    logger(
      "error",
      `error delete user ${error instanceof Error ? error.message : error}`,
    );

    return NextResponse.json(
      {
        success: false,
        message: `Error regiter user ${error instanceof Error ? error.message : error}`,
        data: null,
      },
      { status: 500 },
    );
  }
};
