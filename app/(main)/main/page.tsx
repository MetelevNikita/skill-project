'use client'

import React, { FC, useState } from 'react'

// css

import styles from './page.module.css'

// 

import { Card, CardBody, CardText, CardTitle, Col, Container, Row } from 'react-bootstrap'

//

import TaskQrCode from '@/app/components/UI/TaskQrCode/TaskQrCode'

// types


import { fieldMainArrType } from '@/app/types/mainTypes'
import MyInput from '@/app/components/UI/MyInput/MyInput';
import MyButton from '@/app/components/UI/MyButton/MyButton';

type courseType = {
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


const Page = () => {

  const [course, setCourse] = useState<courseType | any>({
    fio: '',
    telegramId: '',
    department: '',
    company: '',
    courseName: '',
    courseGoal: '',
    employeesCount: '',
    frequency: '',
    employeesCategory: '',
    duration: '',
    economicEffect: '',
    curator: '',
    desiredDeadline: ''
  })




  async function onSubmitHandler (e: any): Promise<void> {
    try {
      
      e.preventDefault()
      console.log('data is done')
      console.log(course)

      

      const response = await fetch('/api/task', {
        method: 'POST',
        headers: {
          'Content-type': 'aplication/json'
        },
        body: JSON.stringify(course)
      })



      if (!response.ok) {
        throw new Error(`Error API server ${response.status} - ${response.statusText}`)
      }

      const data = await response.json()
      console.log('DATA FROM MAIN ', data)


      
    } catch (error: unknown) {
      console.error(`ERROR API SERVER ${(error instanceof Error) ? error.message : error}`)
      throw error
    }
  }


  async function onResetHandler (): Promise<void> {
    try {

      const confirm = window.confirm('Вы уверены что хотите очистить')

      if (confirm) {
        setCourse({
          fio: '',
          telegramId: '',
          department: '',
          company: '',
          courseName: '',
          courseGoal: '',
          employeesCount: '',
          frequency: '',
          employeesCategory: '',
          duration: '',
          economicEffect: '',
          curator: '',
          desiredDeadline: ''
        })
      } else {
          return
      }


      
    } catch (error: unknown) {
      console.error(`ERROR CLEAR FORM ${(error instanceof Error) ? error.message : error}`)
      throw error
    }
  }


const courseArr = [
  {
    id: 1,
    name: 'fio',
    title: 'Ваше ФИО',
    type: 'text',
    placeholder: 'Иванов Иван Иванович',
    required: true,
    minLength: 2,
  },
  {
    id: 2,
    name: 'telegramId',
    title: 'Telegram ID',
    type: 'text',
    placeholder: '@username',
    required: true,
    minLength: 2,
  },
  {
    id: 3,
    name: 'department',
    title: 'Наименование отдела/службы',
    type: 'text',
    placeholder: 'Отдел обучения',
    required: true,
    minLength: 2,
  },
  {
    id: 4,
    name: 'company',
    title: 'Наименование филиала/компании',
    type: 'text',
    placeholder: 'Филиал г. Уфа',
    required: true,
    minLength: 2,
  },
  {
    id: 5,
    name: 'courseName',
    title: 'Наименование учебного курса',
    type: 'text',
    placeholder: 'Введите название курса',
    required: true,
    minLength: 2,
  },
  {
    id: 6,
    name: 'courseGoal',
    title: 'Цель учебного курса',
    type: 'textarea',
    placeholder: 'Опишите цель курса',
    required: true,
    minLength: 5,
  },
  {
    id: 7,
    name: 'employeesCount',
    title: 'Примерное количество сотрудников, которым необходимо пройти обучение по вашему курсу',
    type: 'number',
    placeholder: '10',
    required: true,
    minLength: 1,
  },
  {
    id: 8,
    name: 'frequency',
    title: 'Периодичность обучения (однократно, ежегодно, ваш вариант)',
    type: 'text',
    placeholder: 'Ежегодно',
    required: true,
    minLength: 2,
  },
  {
    id: 9,
    name: 'employeesCategory',
    title: 'Категория сотрудников, которым необходимо пройти обучение по вашему курсу (новые сотрудники после трудоустройства, работающие сотрудники, все)',
    type: 'text',
    placeholder: 'Все',
    required: true,
    minLength: 2,
  },
  {
    id: 10,
    name: 'duration',
    title: 'Примерное время, которое потребуется для прохождения обучения',
    type: 'text',
    placeholder: '2 часа',
    required: true,
    minLength: 2,
  },
  {
    id: 11,
    name: 'economicEffect',
    title: 'Экономическая эффективность курса (сколько денег можно будет сэкономить благодаря внедрению обучения по вашему курсу?)',
    type: 'textarea',
    placeholder: 'Опишите экономическую эффективность',
    required: true,
    minLength: 5,
  },
  {
    id: 12,
    name: 'curator',
    title: 'Кто будет куратором курса от вашего отдела: готовить учебные материалы, определять категории обучающихся, следить за прохождением обучения, проверять домашнее задание, своевременно актуализировать материал на платформе?',
    type: 'text',
    placeholder: 'Иванов Иван Иванович',
    required: true,
    minLength: 2,
  },
  {
    id: 13,
    name: 'desiredDeadline',
    title: 'Желаемое время изготовления курса',
    type: 'date',
    placeholder: '01.09.2026',
    required: true,
    minLength: 2,
  },
] as fieldMainArrType[]
 

  return (
    <main className={`${styles.workspace} flex-grow-1`}>
      <Container fluid className={`${styles.content} px-0`}>
        <Row className="g-0">
          <Col as="header" className={`${styles.intro} d-flex flex-column`}>
            <p className={`${styles.breadcrumb} mb-0`}>Личный кабинет&nbsp; / &nbsp;Новая заявка</p>
            <h1 className={`${styles.title} mb-0 fw-semibold`}>Создать заявку</h1>
            <p className={`${styles.muted} mb-0`}>
              Расскажите, что нужно сделать. Мы поможем найти решение.
            </p>
          </Col>
        </Row>


        <Row className={`${styles.columns} g-0 align-items-start`}>
          <Col lg className="d-none d-lg-block" aria-hidden="true" as={'form'} onSubmit={onSubmitHandler}>
            {/* Место для формы создания заявки */}
            
            <div className={styles.form_block}>

            {
              
              (courseArr) && courseArr.map((item: fieldMainArrType, index: number): React.ReactNode => {
                return (
                  <Col key={index} className={'mt-2'}>
                  <MyInput
                    title={item.title}
                    name={item.name}
                    type={item.type}
                    placeholder={item.placeholder}
                    value={course[item.name].value as string ?? ''}
                    onChange={(e) => {
                      setCourse({...course, [item.name]: {label: item.title, value: e.target.value}})
                    }}                 
                  />
                  </Col>
                )
              })

            }

            </div>


            <Row className={'mt-3'}>
              <Col>
                <MyButton
                  type={'submit'}
                  title={'Создать'}
                  onClick={() => {
                    console.log('Заявка отправлена')
                  }}
                />
              </Col>


              <Col>
                <MyButton
                  type={'reset'}
                  title={'Сбросить'}
                  onClick={() => {
                    onResetHandler()
                  }}
                />
              </Col>

            </Row>
          </Col>


          <Col as="aside" xs={12} lg="auto" className={`${styles.sidebar} d-flex flex-column`}>
            <div className="d-none d-lg-block">
              <TaskQrCode />
            </div>

            <Card as="section" className={`${styles.advice} d-lg-none border-0`}>
              <CardBody className="p-4">
                <CardTitle as="h2" className={`${styles.adviceTitle} mb-3 fw-semibold`}>
                  Хорошая заявка — быстрое решение
                </CardTitle>

                <ol className={`${styles.adviceList} d-flex flex-column mb-0`}>
                  <li>Кратко сформулируйте задачу в заголовке.</li>
                  <li>Добавьте детали и опишите ожидаемый результат.</li>
                  <li>Укажите исполнителя и срок, если они известны.</li>
                </ol>
              </CardBody>
            </Card>

            <Card as="section" className={`${styles.next} border-0`}>
              <CardBody className="p-4">
                <CardTitle as="h2" className={`${styles.nextTitle} fw-semibold`}>
                  Что будет дальше?
                </CardTitle>

                <CardText className={styles.muted}>
                  После создания заявка появится в разделе «Мои задачи». Там можно посмотреть статус и исполнителя.
                </CardText>
              </CardBody>
            </Card>

            <p className={`${styles.note} mb-0`}>* Обязательные поля</p>
          </Col>
        </Row>
      </Container>
    </main>
  )
}

export default Page
