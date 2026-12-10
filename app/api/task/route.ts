import { NextResponse, NextRequest } from "next/server";
import { logger } from "@/app/logger/logger";
import { telegramSendMessage } from "@/app/module/telegram/telegramSendMessage";
import { sendMessageYouGile } from "@/app/module/yougile/sendMessageYouGile";

//

import { isRecord } from "@/app/lib/isRecord";

//

import { prisma } from "./../../lib/prisma";

import type { CourseField, CourseRequest } from "@/app/types/mainTypes";

// Проверяет поля заявки перед передачей данных в YouGile и Telegram.

function isCourseField(value: unknown): value is CourseField {
  return (
    isRecord(value) &&
    typeof value.label === "string" &&
    typeof value.value === "string"
  );
}

// Проверяет обязательные поля и формат остальных полей заявки.
function isCourseRequest(value: unknown): value is CourseRequest {
  return (
    isRecord(value) &&
    isCourseField(value.courseName) &&
    isCourseField(value.desiredDeadline) &&
    Object.values(value).every(isCourseField)
  );
}

export const GET = async () => {
  try {
    const users = await prisma.user.findMany();

    //

    return NextResponse.json(
      {
        success: true,
        data: users,
        message: "user find",
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    logger(
      "error",
      `Error get api /api/task ${error instanceof Error ? error.message : error}`,
    );
    throw error;
  }
};

// Принимает заявку и отправляет её в YouGile и Telegram.
export const POST = async (req: NextRequest) => {
  try {
    const body: unknown = await req.json().catch(() => undefined);
    if (!isCourseRequest(body)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid course request",
        },
        { status: 400 },
      );
    }

    console.log(" body ", body);

    // YG

    const ygKey = process.env.YG_KEY;

    if (!ygKey) {
      logger("error", "Error! ygKey is required, check .env");
      throw new Error(`Error! ygKey is reqiered`);
    }

    await sendMessageYouGile(body, ygKey);

    // TG

    const tgIdTask = process.env.TASK_GROUP_ID;

    if (!tgIdTask) {
      throw new Error(`Error task group is not defined`);
    }

    await telegramSendMessage(tgIdTask, body);

    //

    return NextResponse.json(
      {
        success: true,
        data: "DONE",
        message: "DONE",
      },
      { status: 200 },
    );
  } catch (error: unknown) {
    logger(
      "error",
      `Error post api /api/task ${error instanceof Error ? error.message : error}`,
    );
    throw error;
  }
};
