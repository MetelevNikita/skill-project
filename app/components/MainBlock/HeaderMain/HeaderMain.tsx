'use client'

import Image from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'motion/react'
import { Col, Row } from 'react-bootstrap'

import MyButton from '../../UI/MyButton/MyButton'
import styles from './Header.module.css'

const menuItems = [
  { label: 'Создать заявку', value: 'create', path: '/main', isActive: true },
  { label: 'Мои задачи', value: 'tasks', path: '/main/tasks', isActive: false },
  { label: 'Мой профиль', value: 'profile', path: '/main/profile', isActive: false },
]

const HeaderMain = () => {

  console.log('HEADER MAIN!!!!')

  const pathname = usePathname()
  const router = useRouter()

  return (
    <Row as="header" md={12} className={`${styles.header} g-0 mx-auto align-items-center`}>


      <Col xs="auto" className={'d-flex align-items-center justify-content-center'}>
        <motion.div
          className={styles.brand}
          initial={{
            y: -120,
            opacity: 0
          }}
          animate={{
            y: 0,
            opacity: 1
          }}
          transition={{
            duration: 1,
          }}
        >
        <Image
          className="img-fluid"
          src="/ufanet-logo.png"
          alt="Уфанет"
          width={164}
          height={64}
        />
        </motion.div>
      </Col>

      <Col className={`${styles.service} d-flex flex-column`}>
        <span className={`${styles.title} fw-semibold`}>Сервис заявок</span>
        <span className={styles.subtitle}>Тренинговый центр</span>
      </Col>

      <Col as="nav" xs={12} lg="auto" aria-label="Основная навигация">
        <Row className={`${styles.menu} g-0 align-items-center`}>


          {menuItems.map(({ label, value, path }) => {
            const isCurrent = pathname === path
 
            return (
              <Col 
                xs="auto"
                key={path}
                className={styles.menuItem}
                aria-current={isCurrent ? 'page' : undefined}>

                <MyButton
                  title={label}
                  type="button"
                  value={value}
                  onClick={(e: any) => {
                    console.log(e.target.value)
                    router.push(path)
                  }}
                />
              </Col>
            )
          })}


        </Row>
      </Col>
    </Row>
  )
}


export default HeaderMain
