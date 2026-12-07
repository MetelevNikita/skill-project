
import { YouGileGET } from "./youGileInstance/YouGileGET"
import { isRecord } from "@/app/lib/isRecord"

// Ищет элемент с указанным названием в ответе со списком досок или колонок.
function findByTitle (value: unknown, title: string) {
  if (!isRecord(value) || !Array.isArray(value.content)) {
    throw new Error('Invalid YouGile boards or columns response')
  }
  return value.content.find((item: unknown): item is { id: string; title: string } =>
    isRecord(item) && typeof item.id === 'string' && item.title === title
  )
}

// Ищет колонку для заявок по настройкам проекта.
export async function youGileGetColumn () {

  
  const ygKey = process.env.YG_KEY
  const board = process.env.YG_BOARD
  const column = process.env.YG_COLUMNS

  console.log(board, column)

  if (!ygKey || !board || !column) {
    throw new Error(`error, yougile key, board, column is required`)
  }


  const boards = await YouGileGET('/boards', ygKey)


  const currentBoard = findByTitle(boards, board)

  if (!currentBoard) {
    throw new Error(`Dont find current board`)
  }

  //

  const columns = await YouGileGET(`/columns?boardId=${currentBoard.id}`, ygKey)
  const inboxColumn = findByTitle(columns, column)
  

  if (!inboxColumn) {
    throw new Error(`Dont find current column`)
  }
  
  return inboxColumn




}


