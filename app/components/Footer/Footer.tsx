import { Col, Row } from 'react-bootstrap'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <Row as="footer" className={`${styles.footer} mt-auto g-0 text-center text-sm-start justify-content-between`}>
      <Col xs={12} sm="auto">© 2026 Уфанет · Тренинговый центр</Col>
      <Col xs={12} sm="auto" className={`${styles.tagline} fw-medium`}>Друзья всегда с тобой</Col>
    </Row>
  )
}
