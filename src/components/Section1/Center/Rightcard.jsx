import React from 'react'
import styles from './main.module.css'
import { ArrowRight } from 'lucide-react'

function Rightcard(props) {
  return (
    <div>
        <div className={styles.card}>
            <img src={props.user.img} alt="" />
            <div className={styles.card_text}>
                <h6 className={styles.counter}>{props.index+1}</h6>
                <div className={styles.card_value}>
                    <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Est nemo nostrum corporis tenetur aliquid quae rerum enim excepturi, soluta suscipit possimus in.</p>
                    <div className={styles.card_buttons}>
                        <button style={{ backgroundColor:props.user.color}}>{props.user.tag}</button>
                        <button style={{ backgroundColor:props.user.color}}><ArrowRight size={20}/></button>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
} 

export default Rightcard
