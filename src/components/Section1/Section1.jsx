import React from 'react'
import Navebar from './Navbar/Navebar.jsx'
import Center from './Center/Center.jsx'
import './section.css'

function Section1(props) {
  return (
    <div className='section1'>
      <Navebar/>
      <Center user={props.user}/>
    </div>
  )
}

export default Section1
