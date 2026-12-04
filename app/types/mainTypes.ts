import { ChangeEventHandler } from "react";

export type fieldMainArrType = {
  id: number,
  name: string,
  title: string,
  type: "text" | "password" | "date"
  placeholder: string,
  value: string,
  onChange: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>

  required: boolean,
  minLength: number


}


