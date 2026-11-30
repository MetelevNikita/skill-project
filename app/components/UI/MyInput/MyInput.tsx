
import styles from './MyInput.module.css'

//

import { FC } from 'react'

//

import { Row, Col } from 'react-bootstrap'


interface MyInputProps {

}


const MyInput: FC<> = () => {
  return (
    <div>
      <span>{title}</span>
      <input
        type=''
        placeholder=''
        value={ }
        onChange={ }
      />
    </div>
  )
}

export default MyInput
