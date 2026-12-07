import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/app/logger/logger";
import { isRecord } from "@/app/lib/isRecord";

//

import { Bot } from 'grammy'

//

import { YouGileGET } from "@/app/module/yougile/youGileInstance/YouGileGET";



export const POST = async (req: NextRequest) => {
  
  try {

    const body: unknown = await req.json()
    if (!isRecord(body) || !isRecord(body.payload) || typeof body.payload.columnId !== 'string') {
      throw new Error('YouGile webhook payload must include a column ID')
    }

    const columnId = body.payload.columnId

    // getColumn
    
    const ygKey = process.env.YG_KEY

    if (!ygKey) {
      throw new Error(`error webhook yougile key is required`)
    }
    
    const column = await YouGileGET(`/columns/${columnId}`, ygKey)
    console.log(column)

    //


    const telegramBot = globalThis.telegramBot as Bot


    




    return NextResponse.json({
      success: true,
      data: [],
      message: 'webhook done'
    })
    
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
  

}
