'use client'

import { useState, type ChangeEvent, SubmitEvent } from 'react'
import { useRouter } from 'next/navigation'



import { Button, Col, Container, Row } from 'react-bootstrap'

import MyInput from '../components/UI/MyInput/MyInput'
import MyButton from '../components/UI/MyButton/MyButton'

//

import styles from './page.module.css'

//

import { fieldAuthArrType } from '../types/authType'

type AuthState = {
  login: string
  password: string
}

const AuthPage = () => {

  const router = useRouter()

  const [auth, setAuth] = useState<AuthState>({
    login: '',
    password: '',
  })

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


  async function authHandler (event: SubmitEvent<HTMLFormElement>): Promise<void> {
    try {
      
      event.preventDefault()
      const { login, password } = auth as {login: string, password: string}


      console.log(login, password)

      // const response = await fetch('/api/auth', {
      //   method: 'POST',
      //   headers: {
      //     'Content-type': 'application/json'
      //   },
      //   body: JSON.stringify({login, password})
      // })
      //
      // if (!response.ok) {
      //   throw new Error(`Error api server ${response.status} - ${response.statusText}`)
      // }
      //
    } catch (error: unknown) {
      console.error(`Error auth user ${(error instanceof Error) ? error.message : error}`)
      throw error
    }
  }


  //
  

  return (
    <>
      <Row className={`${styles.loginLayout} g-0`}>
        <Col xs={12}>
          <Container fluid className={`${styles.container} px-0`}>
            <Row className="g-0 justify-content-center">
              <Col xs={12} className={`${styles.form} d-flex flex-column`} as={'form'} onSubmit={authHandler}>



                <header className={styles.intro}>
                  <p className={`${styles.eyebrow} mb-0 fw-semibold`}>СЕРВИС ЗАЯВОК</p>
                  <h1 className={`${styles.title} mb-0 fw-semibold`}>С возвращением!</h1>
                  <p className={`${styles.description} mb-0`}>
                    Войдите в аккаунт, чтобы продолжить работу<br className="d-none d-sm-inline" />{' '}
                    с заявками тренингового центра.
                  </p>
                </header>


                {/* FIELD */}

                <Row className={`${styles.fields} g-0`}>

                  {authArr.map((item, index) => (
                    <Col key={index} xs={12}>
                      <MyInput
                        title={item.title}
                        name={item.name}
                        type={item.type} as const
                        placeholder={item.placeholder}
                        value={item.value ?? ''}
                        onChange={item.onChange}
                        required={true}
                        minLength={item.minLength}
                      />
                    </Col>
                  ))}

                </Row>



                 {/* forgot password */}

                <Row className={`${styles.help} g-0 align-items-center justify-content-between`}>

                  <Col xs="auto">Корпоративный аккаунт</Col>
                  <Col xs="auto">
                    <Button variant="link" className={`${styles.recovery} p-0 text-decoration-none`} disabled>
                      Забыли пароль?
                    </Button>
                  </Col>

                </Row>
                  


                {/* BTNS */}

                <Row className={`${styles.actions} g-0`}>

                  <Col xs className={styles.action}>
                    <MyButton
                      type={"submit"}
                      title="Войти"
                    />
                  </Col>

                  <Col xs className={styles.action}>
                  <MyButton
                      title={'Регистрация'}
                      type={'button'}
                      onClick={() => {
                        router.push('/registration')
                      }}
                  />
                  </Col>

                </Row>




              </Col>
            </Row>
          </Container>
        </Col>
      </Row>
    </>
  )
}


export default AuthPage
