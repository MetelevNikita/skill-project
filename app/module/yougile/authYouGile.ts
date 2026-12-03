


import { logger } from "@/app/logger/logger";
import { youGilePOST } from "./youGileInstance/youGilePOST";


type Keys = {
  key: string,
  timestamp: string
  companyId: string
}


type Companys = {
  id: string,
  name: string,
  isAdmin: boolean
}



export async function getYouGileKey (login: string, password: string, companyName: string): Promise<string> {

  const company = await youGilePOST('auth/companies', {login, password}) as {paging: Record<string, number | boolean>, content: Companys[]}
  const currentCompany = company.content.find((item: {name: string}) => item.name == companyName)

  if (!currentCompany) {
    logger('error', `not find correct company`)
    throw new Error(`not find correct company`)
  }

  const keys = await youGilePOST('auth/keys/get', {login, password, companyId: currentCompany.id}) as Keys[]


  if (keys.length < 1) {
    logger('info', `Key is empty, create new key from project`)
    const newKey = await youGilePOST('auth/keys', {
      login,
      password,
      companyId: currentCompany.id
    })


    process.env.YG_KEY = newKey.key
    return newKey.key
  } else {
    logger('info', `key is done ${keys[0].key}`)
    process.env.YG_KEY = keys[0].key
    return keys[0].key
  }

  
 } 
