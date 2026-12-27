import { useState } from 'react'
import Left from './component/left'
import Right from './component/right'

import './App.css'

function App() {

  const [task, setTask] = useState([]);

  return (
    <div className="flex bg-black h-screen">
      <Left task={task} setTask={setTask} />
      <Right task={task} setTask={setTask} />
    </div>
  )
}

export default App