import { logger } from "@/app/logger/logger";



// Отправляет данные в YouGile и возвращает JSON для проверки в месте вызова.
export async function YouGilePOST (endpoint: string, dataObject: Record<string, unknown>, key?: string): Promise<unknown> {

 const url = process.env.YG_URL as string

  if (!url) {
    logger('error', `Error empty require data (url)`)
    throw new Error(`Error empty require data (url)`)
  }

  try {


    let response


    if (key) {
         response = await fetch(`${url}/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-type':'application/json',
          'Authorization': `Bearer ${key}`

        },
        body: JSON.stringify(dataObject)
        })



    } else {

        response = await fetch(`${url}/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-type':'application/json'

        },
        body: JSON.stringify(dataObject)
        })

    }


    if (!response.ok) {
      logger('error', `Error post responce from YouGile ${response.status} - ${response.statusText}`)
      throw new Error(`Error post responce from YouGile ${response.status} - ${response.statusText}`)
    }
    
    const data: unknown = await response.json()
    return data

  } catch (error: unknown) {
    logger('error', `Error yougile data ${(error instanceof Error) ? error.message : error}`)
    throw error
  }
  
}
