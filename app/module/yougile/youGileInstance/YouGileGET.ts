import { logger } from "@/app/logger/logger"

// Получает JSON из YouGile для проверки в месте вызова.
export async function YouGileGET (endpoint: string, key: string, id?: string): Promise<unknown> {
  
  try {

    const url = process.env.YG_URL

    if (!url) {
      logger('error', `not require url from yougile GET`)
      throw new Error(`not require url from yougile GET`)
    }
    

    const responce = await fetch((id) ? `${url}/${endpoint}/${id}` : `${url}/${endpoint}`, {
      method: 'GET',
      headers: {
        'Content-type': 'application/json',
        'Authorization': `Bearer ${key}`
      }
    })


    if (!responce.ok) {
      logger('error', `Error post responce from YouGile ${responce.status} - ${responce.statusText}`)
      throw new Error(`Error post responce from YouGile ${responce.status} - ${responce.statusText}`)
    }


    const data: unknown = await responce.json()
    return data
    
   
  } catch (error: unknown) {
    logger('error', `Error yougile data ${(error instanceof Error) ? error.message : error}`) 
    throw error
  }


}
