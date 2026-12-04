import { NextResponse, NextRequest } from "next/server";
import { logger } from "@/app/logger/logger";
import { telegramSendMessage } from "@/app/module/telegram/telegramSendMessage";
import { th } from "motion/react-m";








export const GET = async () => {
  try {

    
    return NextResponse.json({
      success: true,
      data: 'DONE',
      message: "DONE"
    }, {status: 200})


  } catch (error: unknown) {
    logger('error', `Error get api /api/task ${(error instanceof Error) ? error.message : error}`)
    throw error
  }
}




export const POST = async (req: NextRequest): Promise<NextResponse<any>> => {
  
  try {

    const bot = globalThis.telegramBot


    console.log(bot)


    const body = await req.json()
    console.log(' body ', body)



    // TG



    const tgIdTask = process.env.TASK_GROUP_ID

    if (!tgIdTask) {
      throw new Error(`Error task group is not defined`)
    }

    await telegramSendMessage(tgIdTask, body)

    //


  
    return NextResponse.json({
      success: true,
      data: 'DONE',
      message: "DONE"
    }, {status: 200})


    
  } catch (error: unknown) {
    logger('error', `Error post api /api/task ${(error instanceof Error) ? error.message : error}`)
    throw error
  }


}
