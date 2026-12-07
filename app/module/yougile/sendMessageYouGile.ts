

import { logger } from "@/app/logger/logger";

//

import { youGileGetColumn } from "./youGileGetColumn";
import { YouGilePOST } from "./youGileInstance/YouGilePOST";

//

import { buildCourseMessageYG } from "@/app/lib/messageInstance";
import type { CourseRequest } from "@/app/types/mainTypes";

// Создаёт задачу YouGile из полей заявки.
export async function sendMessageYouGile (body: CourseRequest, key: string): Promise<void> {
    
  const column = await youGileGetColumn()
  console.log(column.id)
  


  const deadline = Date.parse(body.desiredDeadline.value)

  if (!Number.isFinite(deadline)) {
    throw new Error('Invalid desired deadline')
  }

  const messageObj = {
    title: body.courseName.value,
    columnId: column.id,
    description: buildCourseMessageYG(body),
    deadline: { deadline, withTime: false }
  }


  console.log(messageObj)

  try {
   await YouGilePOST('tasks', messageObj, key) 
  } catch (error) {
    logger('error', 'Error create task yougile')
    throw error
  }

}
