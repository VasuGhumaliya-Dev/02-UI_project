import React from 'react'
import styles from './main.module.css'
import Rightcard from './Rightcard.jsx'

function RightContent(props) {
  return (
    <div>
        <div className={styles.right}>
            {
                props.user.map(function(elem,idx){
                    return(
                        <Rightcard user={elem} key={idx} index={idx}/>
                    )
                })
            }
        </div>
    </div>
  )
}

export default RightContent
