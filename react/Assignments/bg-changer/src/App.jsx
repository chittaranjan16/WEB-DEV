import { useState } from 'react'
import './App.css'

function App() {
  const [color, setColor] = useState("black")

  return (
    <div className="container" style={{ backgroundColor: color }}>

      <div className="colorbar">

        <button onClick={() => setColor("red")}>
          Red
        </button>

        <button onClick={() => setColor("green")}>
          Green
        </button>

        <button onClick={() => setColor("blue")}>
          Blue
        </button>

      </div>

    </div>
  )
}

export default App
