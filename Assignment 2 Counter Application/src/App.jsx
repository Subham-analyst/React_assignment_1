import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const increment = () => setCount(count + 1)
  const decrement = () => { if (count > 0) setCount(count - 1) }
  const reset = () => setCount(0)

  return (
    <div className="container">
      <h1>Counter Application</h1>
      <div className="counter-box">
        <p className="count-display">Count: {count}</p>
        <div className="button-group">
          <button onClick={increment}>Increment</button>
          <button onClick={decrement} disabled={count === 0}>Decrement</button>
          <button onClick={reset}>Reset</button>
        </div>
        <p className="bonus-display">{count % 2 === 0 ? 'Even' : 'Odd'}</p>
      </div>
    </div>
  )
}

export default App
