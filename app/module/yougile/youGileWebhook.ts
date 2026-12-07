

import { logger } from "@/app/logger/logger";
import { YouGileGET } from "./youGileInstance/YouGileGET";
import { YouGilePOST } from "./youGileInstance/YouGilePOST";
import { isRecord } from "@/app/lib/isRecord";
import type { YouGileWebhook } from "@/app/types/youGileTypes";

// Проверяет поля подписки перед поиском и удалением вебхуков.
function isYouGileWebhook (value: unknown): value is YouGileWebhook {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.url === 'string'
    && typeof value.event === 'string'
}


// Удаляет прежние подписки перед регистрацией нового вебхука.
async function deleteAllWebhooks (
  webhooks: YouGileWebhook[],
  key: string
) { 
    const url = process.env.YG_URL

    if (!url) {
      logger('info', `delete FN need yougile url, check enirovment`)
      throw new Error(`delete FN need yougile url, check enirovment`)
    }

    await Promise.all(webhooks.map(async (item) => {
      const res = await fetch(`${url}/webhooks/${item.id}`, {
        method: 'PUT',
        headers: {
          'Content-type': 'application/json',
          'Authorization': `Bearer ${key}`
        },
        body: JSON.stringify({
          deleted: true,
          url: item.url
        })
      })

      const data: unknown = await res.json()
      console.log('delete ', data)
    }))
    
  }


//

// Переиспользует существующий вебхук или регистрирует его для текущего URL.
export async function startYouGileWebhook () {



  const ygKey = process.env.YG_KEY
  const urlYg = process.env.WEBHOOK_URL

  if (!ygKey || !urlYg) {
    logger('error', `yougile key and url is required`)
    throw new Error(`ygKey and url is required`) 
  }

  const webhookUrl = `${urlYg.replace(/\/+$/, '')}/api/webhook_yougile`
  const webhooks = await YouGileGET('/webhooks', ygKey)

  if (!Array.isArray(webhooks) || !webhooks.every(isYouGileWebhook)) {
    logger('error', 'error get webhooks')
    throw new Error(`error get webhooks`)
  }



  for (const item of webhooks) {

    if (item.url === webhookUrl) {
      logger('info', `webhook for this URL is find ${item.url} - ${item.event}`)
      return item
    }
  }


  logger('info', `webhook project not exist, create ${webhookUrl}`)


  //delete all
  
  await deleteAllWebhooks(webhooks, ygKey)

  //

 const newWebhook = await YouGilePOST('/webhooks', {
    url: webhookUrl,
    event: 'task-*'
  }, ygKey)

  if (!isRecord(newWebhook) || typeof newWebhook.id !== 'string') {
    throw new Error('Invalid YouGile webhook response')
  }

  logger(`log`, `webhook create ${newWebhook.id}`) 
  return newWebhook


}
