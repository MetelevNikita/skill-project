
import { styleText } from "node:util" 


export function logger (log: "log" | "info" | "error", text: string) {


  const logTime = new Date().toLocaleTimeString('RU-ru', {timeStyle: 'short'})
  const logDate = new Date().toLocaleDateString('RU-ru', {dateStyle: 'short'})

  switch (log) {
    case "log":
      console.log(styleText(['white', 'italic'], `>> log ${logDate} - ${logTime} \t ${styleText('green', text)}`))
      break
    case "info":
      console.log(styleText(['white', 'italic'], `>> log ${logDate} - ${logTime} \t ${styleText('yellow', text)}`))
      break
    case "error":
      console.log(styleText(['white', 'italic'], `>> log ${logDate} - ${logTime} \t ${styleText('red', text)}`))
      break
    default:
      console.log(styleText(['blue', 'bold'], 'Значение не попадает в лог'))
      return
    
  }


}
