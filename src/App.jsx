import { useState, useEffect } from 'react'
import './App.css'

export default function App() {
  const now = new Date();
  const [sec, setSec] = useState(0);

  useEffect(()=>{
    const timerS = setTimeout(() => {
    setSec(prev => prev + 1);
  }, 1000);

  return ()=> clearTimeout(timerS);
  }, [sec])

  return (
  <>
  <div className='clock-container'>
    <span id='hour'>
      {now.getHours()}
      </span>

    <span id='min'>
      {now.getMinutes()}
      </span>

    <span id='sec'>
      {now.getSeconds()}
      </span>
  </div>
  </>
)};