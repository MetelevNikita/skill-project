import { logger } from "@/app/logger/logger";
import { InlineKeyboard } from "grammy";
import type { CourseField } from "@/app/types/mainTypes";

//

const bot = globalThis.telegramBot

//


import { buildCourseMessageTG } from "./../../lib/messageInstance";


const answersKeyboard = new InlineKeyboard()
.text('Согласовать', 'agreed')
.text('Отклонить', 'disaggreed')

// 

export async function telegramSendMessage (tgId: string, body: Record<string, CourseField>): Promise<void> {



  if (!bot) {
    logger('error', 'bot not initialize')
    throw new Error(`Telegram bot undefined`)
  }


  let checkMessage


  try {
    logger('info', 'запусукаем проверку отправки сообщения')

    checkMessage = await bot.api.sendMessage(
      tgId, 
      'Начина ем отправку',
      {parse_mode: 'HTML'}
    )
    
  } catch (error: unknown) {
    logger('error', `error check message ${(error instanceof Error) ? error.message : error}`)
    throw error
  }



  const messageId = checkMessage.message_id


  try {

    logger('info', 'запускает отправку сообщения')

    setTimeout(async () => {
      await bot.api.editMessageText(
        tgId,
        messageId,
        buildCourseMessageTG(body),
        {
        parse_mode: 'HTML',
          reply_markup: answersKeyboard
        }
      )
    }, 4000)
  } catch (error: unknown) {
    logger('error', `error send message ${(error instanceof Error) ? error.message : error}`)
    throw error
  }

}
