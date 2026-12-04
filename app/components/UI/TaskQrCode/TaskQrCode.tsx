// css

import styles from './TaskQrCode.module.css'

//

import Image from 'next/image'
import { Card, CardBody, CardText, CardTitle } from 'react-bootstrap'

//


const TaskQrCode = () => {
  return (
    <Card as="section" className={`${styles.card} border-0`}>
      <CardBody className={`${styles.body} d-flex flex-column align-items-start p-4`}>
        <CardTitle as="h2" className={`${styles.title} mb-0 fw-semibold`}>
          Будьте в курсе статуса заявки
        </CardTitle>

        <CardText className={`${styles.description} mb-0`}>
          Подпишитесь на бота, чтобы получать уведомления об изменении статуса ваших заявок.
        </CardText>

        <Image
          className={styles.code}
          src="/task-status-qr.png"
          alt="Тестовый QR-код, ведущий на example.com"
          width={198}
          height={198}
          unoptimized
        />
      </CardBody>
    </Card>
  )
}

export default TaskQrCode
