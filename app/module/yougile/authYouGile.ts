


import { logger } from "@/app/logger/logger";
import { isRecord } from "@/app/lib/isRecord";
import { YouGilePOST } from "./youGileInstance/YouGilePOST";

// Извлекает строковый ключ из ответа YouGile.
function readYouGileKey (value: unknown): string {
  if (!isRecord(value) || typeof value.key !== 'string') {
    throw new Error('Invalid YouGile key response')
  }
  return value.key
}

// Находит компанию и получает или создаёт её ключ API.
export async function getYouGileKey (login: string, password: string, companyName: string): Promise<string> {

  const company = await YouGilePOST('auth/companies', {login, password})
  if (!isRecord(company) || !Array.isArray(company.content)) {
    throw new Error('Invalid YouGile companies response')
  }

  const currentCompany = company.content.find((item: unknown): item is { id: string } =>
    isRecord(item) && typeof item.id === 'string' && item.name === companyName
  )

  if (!currentCompany) {
    logger('error', `not find correct company`)
    throw new Error(`not find correct company`)
  }

  const keys = await YouGilePOST('auth/keys/get', {login, password, companyId: currentCompany.id})
  if (!Array.isArray(keys)) {
    throw new Error('Invalid YouGile keys response')
  }


  if (keys.length < 1) {
    logger('info', `Key is empty, create new key from project`)
    const newKey = readYouGileKey(await YouGilePOST('auth/keys', {
      login,
      password,
      companyId: currentCompany.id
    }))


    process.env.YG_KEY = newKey
    return newKey
  } else {
    const key = readYouGileKey(keys[0])
    logger('info', 'YouGile key is available')
    process.env.YG_KEY = key
    return key
  }

  
 } 
