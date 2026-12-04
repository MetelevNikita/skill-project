
import { FC, useState } from 'react'
import { motion } from "motion/react"


// style

import styles from './MyButton.module.css'


// type

import type { MouseEventHandler } from 'react';


interface MyButtonInterface {
  title: string,
  value?: string
  type: "submit" | "button" | "reset",
  onClick?: MouseEventHandler<HTMLButtonElement>,

}



const MyButton: FC<MyButtonInterface> = ({ title, value, onClick, type }) => {


  return (
    <motion.button
      whileHover={
        {
          scale: 1.05,
          opacity: 0.8
        }
      }
      whileTap={
        {
          scale: 1.10
        }
      }
      value={value}
      className={styles.my_button}
      type={type}
      onClick={onClick}
    >
      {title}
    </motion.button>
  )
}

export default MyButton
