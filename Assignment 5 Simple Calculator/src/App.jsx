import { useState } from 'react'
import './App.css'

function App() {
  const [num1, setNum1] = useState('')
  const [num2, setNum2] = useState('')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const [op, setOp] = useState('+')

  const calculate = () => {
    const a = parseFloat(num1)
    const b = parseFloat(num2)
    if (isNaN(a) || isNaN(b)) {
      setError('Please enter valid numbers')
      setResult(null)
      return
    }
    setError('')
    switch (op) {
      case '+': setResult(a + b); break
      case '-': setResult(a - b); break
      case '*': setResult(a * b); break
      case '/':
        if (b === 0) {
          setError('Cannot divide by zero')
          setResult(null)
        } else {
          setResult(a / b)
        }
        break
      default: break
    }
  }

  return (
    <div className="calculator">
      <h1>Simple Calculator</h1>
      <div className="inputs">
        <input
          type="number"
          placeholder="First number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
        />
        <input
          type="number"
          placeholder="Second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
        />
      </div>
      <div className="controls">
        <select value={op} onChange={(e) => setOp(e.target.value)}>
          <option value="+">+</option>
          <option value="-">-</option>
          <option value="*">*</option>
          <option value="/">/</option>
        </select>
        <button onClick={calculate}>Calculate</button>
      </div>
      {error && <p className="error">{error}</p>}
      {result !== null && (
        <div className="result">
          Result: <strong>{result}</strong>
        </div>
      )}
    </div>
  )
}

export default App
