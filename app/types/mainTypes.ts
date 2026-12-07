export type fieldMainArrType = {
  id: number,
  name: keyof CourseForm,
  title: string,
  type: "text" | "textarea" | "number" | "date"
  placeholder: string,
  required: boolean,
  minLength: number
}

export type CourseForm = {
  fio: string,
  telegramId: string,
  department: string,
  company: string,
  courseName: string,
  courseGoal: string,
  employeesCount: string,
  frequency: string,
  employeesCategory: string,
  duration: string,
  economicEffect: string,
  curator: string,
  desiredDeadline: string
}

export type CourseField = {
  label: string,
  value: string
}

export type CourseRequest = Record<string, CourseField> & {
  courseName: CourseField,
  desiredDeadline: CourseField
}

