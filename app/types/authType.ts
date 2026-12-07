import type { ChangeEventHandler } from 'react'

export type fieldAuthArrType = {
  id: number,
  name: string,
  title: string,
  type: 'text' | 'password' | 'email'
  placeholder: string,
  value: string,
  onChange: ChangeEventHandler<HTMLInputElement>,

  required?: boolean,
  minLength: number


}


