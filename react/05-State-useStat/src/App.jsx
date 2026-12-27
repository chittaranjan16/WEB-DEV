
import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [name, setname] = useState("default")

  return (
    <div className="main-container">

      {/* Counter Section */}
      <div className="container">
        <h1>Counter</h1>
        <h2>{count}</h2>

        <div className="buttons">
          <button onClick={() => setCount(count + 1)}>
            Increase
          </button>

          <button onClick={() => {
            if (count > 0) {
              setCount(count - 1)
            }
          }}>
            Decrease
          </button>
        </div>
      </div>

      {/* Live Name Section */}
      <div className="container">
        <h1>Live Name Display</h1>

        <input
          type="text"
          placeholder="Enter name"
          onChange={(e) => setname(e.target.value)}
        />

        <h2>{name}</h2>
      </div>

    </div>
  )
}

export default App
