import { logger } from "@/app/logger/logger";



export async function youGilePOST (endpoint: string, dataObject: Record<any, string>): Promise<any> {

 const url = process.env.YG_URL as string

  if (!url) {
    logger('error', `Error empty require data (url)`)
    throw new Error(`Error empty require data (url)`)
  }

  try {

    const responce = await fetch(`${url}/${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-type':'application/json'
      },
      body: JSON.stringify(dataObject)
    })


    if (!responce.ok) {
      logger('error', `Error post responce from YouGile ${responce.status} - ${responce.statusText}`)
      throw new Error(`Error post responce from YouGile ${responce.status} - ${responce.statusText}`)
    }
    
    const data = await responce.json()
    return data

  } catch (error: unknown) {
    logger('error', `Error yougile data ${(error instanceof Error) ? error.message : error}`)
    throw error
  }
  
}
