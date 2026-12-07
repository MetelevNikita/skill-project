'use client'

import { useState, FC, ChangeEventHandler } from 'react'

//

import styles from './MyInput.module.css'

interface MyInputProps {
  title?: string
  name: string
  type: 'text' | 'password' | 'date' | 'email' | 'number' | 'textarea'
  value: string
  onChange: ChangeEventHandler<HTMLInputElement>
  placeholder: string
  minLength?: number,
  required?: boolean
}
const MyInput: FC<MyInputProps> = ({ title, name, type, value, onChange, placeholder, minLength, required=false }) => {
  
  const [isPassword, setIsPassword] = useState<boolean>(false)
  const [isError, setIsError] = useState<boolean>(false)


  return (
    <div className={styles.input_container}>

      {(title) && <span className={styles.input_title}>{title}</span>}
      
      <div className={styles.input_wrapper}>
        <input
          name={name}
          type={(type == 'password') ? (isPassword) ? 'text' : "password" : type}
          value={value}
          onChange={onChange}
          onFocus={() => {
            setIsError(false)
          }}
          placeholder={placeholder}
          required={required}
          minLength={(isPassword) ? minLength : 0} 
          aria-invalid={isError}
          onInvalid={(event: React.SyntheticEvent<HTMLInputElement>) => {
            if (event.currentTarget.validity.valueMissing) {
                event.preventDefault()
                setIsError(true)      
            }
          }
          }
        />
        

        {
          (type === 'password') && 
          (
            <div
              onClick={() => {
                console.log('click')
                setIsPassword(prev => !prev)
              }}
              className={styles.input_btn_visible}>{(isPassword) ? "скрыть" : "показать"}
            </div>
          )
        }
      </div>

      {(isError) && <div className={styles.input_error}>Ошибка поле {title} должно быть заполнено</div>}

    </div>
  )

}

export default MyInput
