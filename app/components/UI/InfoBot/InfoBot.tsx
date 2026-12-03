import { Col, Container, Row } from "react-bootstrap";
import styles from "./InfoBot.module.css";

export default function InfoBot() {
  return (
    <Container className={styles.container}>
      <Row className={styles.card}>
        <Col className={styles.content}>
          <span className={styles.badge}>Обязательно перед входом</span>
          <h2 className={styles.title}>Подписка на бота обязательна</h2>
          <p className={styles.description}>
            Подпишитесь на бота, чтобы получать уведомления об изменении статуса
            ваших заявок.
          </p>
          <p className={styles.instruction}>
            После подписки войдите в аккаунт ниже.
          </p>
        </Col>
        <Col xs="auto" className={styles.qrColumn}>
          <div className={styles.qrPlaceholder} aria-label="QR-код бота">
            QR-код
          </div>
        </Col>
      </Row>
    </Container>
  );
}
