import React from 'react'
import LeftContent from './LeftContent.jsx'
import RightContent from './RightContent.jsx'
import styles from './main.module.css'

function Center(props) {
  return (
    <div className={styles.main}>
        <LeftContent/>
        <RightContent user={props.user}/>

    </div>
  )
}

export default Center
