import { NextRequest, NextResponse } from "next/server";


//
//

import { prisma } from '@/app/lib/prisma'
import { logger } from "@/app/logger/logger";




export const GET = async (_req: NextRequest): Promise<NextResponse> => {

try {
        const users = await prisma.user.findMany()

        if (!users || users.length < 1) {
            return NextResponse.json({
                success: false,
                message: 'users arr is empty',
                data: []
            }, {status: 200})
        }

        return NextResponse.json({
            success: true,
            message: 'Done',
            data: users
        }, {status: 200})
        
        
  
} catch (error: unknown) {
        logger('error', `error get user ${(error instanceof Error) ? error.message : error}`)
        throw error
       } 
}



export const POST = (req: NextRequest) => {

}




