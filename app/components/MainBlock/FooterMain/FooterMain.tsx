// css

import styles from './FooterMain.module.css'

//

import Image from 'next/image'
import Link from 'next/link'

//

import { Row, Col } from 'react-bootstrap'

//


const FooterMain = () => {
  return (
    <Row as="footer" role="contentinfo" className={`${styles.footer} bg-white g-0 mt-auto mx-auto align-items-center`}>
      <Col xs={12} lg>
        <Row className={`${styles.brand} g-0 align-items-center`}>
          <Col xs="auto" className={styles.logo}>
            <Image
              className="d-block object-fit-contain"
              src="/ufanet-logo.png"
              alt=""
              width={126}
              height={48}
            />
          </Col>

          <Col className={`${styles.copyright} d-flex flex-column`}>
            <p className="mb-0 fw-medium">Тренинговый центр Уфанет</p>
            <p className={`${styles.tagline} mb-0`}>© 2026 · Друзья всегда с тобой</p>
          </Col>
        </Row>
      </Col>

      <Col
        as="nav"
        xs={12}
        lg="auto"
        aria-label="Навигация в футере"
        className={`${styles.links} d-flex flex-column flex-lg-row fw-medium`}
      >
        <Link className={styles.link} href="/main/tasks">
          Посмотреть мои задачи
        </Link>
        <Link className={styles.link} href="/main/profile">
          Мой профиль
        </Link>
        <Link className={`${styles.link} ${styles.signOut}`} href="/" replace>
          Выйти из аккаунта
        </Link>
      </Col>
    </Row>
  )
}

export default FooterMain
