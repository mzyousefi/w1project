import { useState } from 'react'
import './App.css'
import ReuseabelCom from './components/ReuseabelCom'


function App() {
  return (
    <>
      <div className='container_section'>
       <ReuseabelCom label="job1" value="create reuseable component"></ReuseabelCom>
       <ReuseabelCom label="number week" value="1"></ReuseabelCom>
       <ReuseabelCom label="course" value="react"></ReuseabelCom>
       <ReuseabelCom label="topic" value="props"></ReuseabelCom>
      </div>
    </>
  )
}

export default App
