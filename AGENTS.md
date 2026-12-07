<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

## Макет проекта в Figma

Перед началом каждой задачи по проекту сверяйся с [макетом «Тренинговый центр Уфанет»](https://www.figma.com/design/YcqgaQctLx4fP3uHIxaO81/%D0%A2%D1%80%D0%B5%D0%BD%D0%B8%D0%BD%D0%B3%D0%BE%D0%B2%D1%8B%D0%B9-%D1%86%D0%B5%D0%BD%D1%82%D1%80%D0%B0-%D0%A3%D1%84%D0%B0%D0%BD%D0%B5%D1%82?node-id=0-1&t=GRD7jAtPnHdzw5KP-1). Используй его как основной источник требований ко всем представленным в нём экранам, компонентам, текстам, стилям, состояниям и пользовательским сценариям.

## Обязательное использование Bootstrap

- При создании и изменении UI-компонентов обязательно использовать Bootstrap и компоненты `react-bootstrap`.
- Для сетки и расположения элементов использовать `Container`, `Row` и `Col` из `react-bootstrap`.
- Если в `react-bootstrap` есть подходящий компонент, использовать его вместо собственной реализации.
- При создании или явно запрошенном изменении разметки сначала использовать Bootstrap props и utility-классы; CSS Modules добавлять для стилей, которых нет в Bootstrap.

## Правки стилей существующих компонентов

- В задачах по стилизации редактируй только файл стилей компонента, например `*.module.css`.
- Сохраняй существующую разметку и используй уже подключённые классы. Меняй JSX, TSX, HTML и `className` только по прямой просьбе пользователя.

## Стиль написания компонентов

При создании компонентов придерживайся приведённых ниже примеров объявления, группировки импортов и отступов. Используй отступ в два пробела и сохраняй пустые строки между смысловыми блоками. Типы выноси в соответствующую папку `types`, например `app/types` для компонентов приложения.

- Компоненты, типизированные через `FC`, всегда объявляй стрелочной функцией через `const` в стиле сниппета `rafce`: `const Component: FC<Props> = (props) => { ... }`. Для экспорта по умолчанию используй отдельную строку `export default Component`.

### Структура компонента страницы

```tsx
// css

import styles from './page.module.css'

//

import { Row, Col } from 'react-bootstrap'

//


const page = () => {
  return (


    <>

      <Row>
        <Col>
          <div>PROFILE</div>
        </Col>
      </Row>


    </>

  )
}

export default page
```

### Объявление функций

Именованные обработчики объявляй через `function`. Для асинхронных обработчиков указывай тип события и возвращаемый тип.

```tsx
  async function authHandler (event: SubmitEvent<HTMLFormElement>): Promise<void> {
    try {

      event.preventDefault()
      const { login, password } = auth


      await authenticate(login, password)

    } catch (error: unknown) {
      console.error(`Error auth user ${(error instanceof Error) ? error.message : error}`)
      throw error
    }
  }
```

### Массивы объектов

Описывай каждое поле объекта с новой строки. Короткие обработчики, относящиеся к одному полю, объявляй стрелочной функцией прямо в объекте.

```tsx
  const authArr = [
    {
      id: 1,
      title: 'Логин',
      name: 'login',
      type: 'text' as const,
      placeholder: 'Введите ваш логин',
      value: auth.login,
      onChange: (e: ChangeEvent<HTMLInputElement>) => {
        const login = e.currentTarget.value
        setAuth(prev => ({ ...prev, login }))
      },
      minLength: 0
    },
    {
      id: 2,
      title: 'Пароль',
      name: "password",
      type: 'password' as const,
      placeholder: 'Введите пароль',
      value: auth.password,
      onChange: (e: ChangeEvent<HTMLInputElement>) => {
        const password = e.currentTarget.value
        setAuth(prev => ({ ...prev, password }))
      },
      minLength: 8
    },
  ] as fieldAuthArrType[]
```


### Комментарии

Оставляй возле всех функций комментарии что и зачем они делают

- // Функция для получения колонок youGile (пример)



