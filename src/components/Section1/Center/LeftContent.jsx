import React from 'react'
import styles from './main.module.css'
import { ArrowUpRight } from 'lucide-react'

function LeftContent() {
  return (
    <div>
      <div className={styles.left}>
            <div className={styles.text}>
                <h1>Prospective<br/><span>customer</span><br/>segmentation</h1>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Magnam sunt hic, provident delectus asperiores ea cumque porro voluptatem pariatur id.</p>
            </div>
            <div className={styles.arrow}>
                <ArrowUpRight size={80}/>
            </div>
        </div>
    </div>
  )
}

export default LeftContent
