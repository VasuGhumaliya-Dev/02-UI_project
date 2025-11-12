import React from 'react'
import Section1 from './components/Section1/Section1'
function App() {
  const users = [
    {
      img:'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600',
      intro:'',
      tag:'Satisfied',
      color:'rgb(0, 102, 254)'
    },
    {
      img:'https://images.unsplash.com/photo-1600275669439-14e40452d20b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687',
      intro:'',
      tag:'UnderServed',
      color:'rgba(219, 2, 2, 1)'
    },
    {
      img:'https://images.unsplash.com/photo-1665436035665-d7dad9086ee2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8d29ya2luZyUyMHByb2Zlc3Npb25hbHxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=600',
      intro:'',
      tag:'Underbanked',
      color:'rgba(230, 184, 0, 1)'
    },
    {
      img:'https://images.unsplash.com/photo-1752170080627-0324ede1ddf2?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mzd8fHdvcmtpbmclMjBwcm9mZXNzaW9uYWx8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=600',
      intro:'',
      tag:'Saved',
      color:'rgb(4, 90, 54)'
    },
  ]
  return (
    <div>
      <Section1 user={users}/>
    </div>
  )
}

export default App
