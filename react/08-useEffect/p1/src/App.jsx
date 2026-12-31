import { useEffect, useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)

  useEffect(()=>{
    console.log("useEffect running")
  },[count])

  return (
    <>
      <h1>count : {count}</h1>
      
      <button onClick={()=>{
        setCount(count+1)
      }}>increase</button>
    </>
  )
}

export default App
