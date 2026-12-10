import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/app/logger/logger";

//

import { prisma } from '@/app/lib/prisma'



export const GET = async (_req: NextRequest, { params }: {params: Promise<{id: string}>}) => {
 try {

        const { id }= await params

        console.log('params ', id)
        
        const user = await prisma.user.findFirst({
          where: {
            id: parseInt(id)
          },
          include: {
            courses: true
          }
        })

        if (!user) {
            return NextResponse.json({
                success: false,
                message: 'users arr is empty',
                data: []
            }, {status: 200})
        }

        return NextResponse.json({
            success: true,
            message: 'Done',
            data: user
        }, {status: 200})
        
        
  
} catch (error: unknown) {
        logger('error', `error get user ${(error instanceof Error) ? error.message : error}`)
        throw error
       }  
}

export const UPDATE = (req: NextRequest, { params }: {params: Promise<{id: string}>}) => {

  try {


    const { id } = await params
    const body = await req.json()


    const user = await prisma.user.findFirst({
      where: {
        id: parseInt(id)
      },
    })

    if (!user) {
      
      return NextResponse.json({
        success: false,
        message: 'user not found',
        data: null
      })
    }



    await prisma.user.update({
      where: {
        id: parseInt(id)
      },
      include: {
        courses: true
      },
      data: body
    })
    

    //
    
    

  } catch (error: unknown) {
        logger('error', `error delete user ${(error instanceof Error) ? error.message : error}`)
        throw error
  }
}

export const DELETE = async (req: NextRequest, { params }: {params: Promise<{id: string}>}) => {
   try {


    const { id } = await params


    const user = await prisma.user.findFirst({
      where: {
        id: parseInt(id)
      }
    })


    if (!user) {
      logger('info', 'not user from database';)
      return NextResponse.json({
        success: false,
        message: 'user not found',
        data: null
      })
    }



    await prisma.user.delete({
      where: {
        id: parseInt(id)
      }
    })

    logger('log', `user id:${user.id} # ${user.fio} was delete`)
  
    
  } catch (error: unknown) {
        logger('error', `error delete user ${(error instanceof Error) ? error.message : error}`)
        throw error
  }
}
