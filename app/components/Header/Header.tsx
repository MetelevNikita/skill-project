
import Image, { type StaticImageData } from 'next/image'
import { Row, Col } from 'react-bootstrap'
import styles from './Header.module.css'

interface HeaderProps {
  logo?: StaticImageData | string
  title?: string
}

export default function Header({
  logo = '/ufanet-logo.png',
  title = 'Тренинговый центр Уфанет',
}: HeaderProps) {
  return (
    <Row as="header" className={`${styles.header} g-0`}>
      <Col xs={12}>
        <Image
          className={styles.logo}
          width={208}
          height={80}
          alt="Уфанет"
          src={logo}
          loading="eager"
        />
      </Col>
      <Col xs={12}>
        <p className={styles.title}>{title}</p>
      </Col>
    </Row>
  )
}
