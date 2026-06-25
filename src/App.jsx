import { useState } from 'react'
import './App.css'

function App() {
  const [randomVal, setRandomVal] = useState(Math.random())

  const generateNew = () => setRandomVal(Math.random())

  return (
    <div className="app-container">
      <h1>Hello World!</h1>
      <p>Here is a random number: {randomVal}</p>
      <button onClick={generateNew}>Generate New Random</button>
    </div>
  )
}

export default App
