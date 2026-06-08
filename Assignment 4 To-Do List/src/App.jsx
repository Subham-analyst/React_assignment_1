import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  const addTask = () => {
    if (input.trim() === '') return
    setTasks([...tasks, input.trim()])
    setInput('')
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  const clearAll = () => {
    setTasks([])
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') addTask()
  }

  return (
    <div className="container">
      <h1>To-Do List</h1>

      <div className="todo-box">
        <div className="input-row">
          <input
            type="text"
            placeholder="Enter a task"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button onClick={addTask}>Add</button>
        </div>

        {tasks.length > 0 && (
          <>
            <ol className="task-list">
              {tasks.map((task, index) => (
                <li key={index}>
                  <span className="task-text">{task}</span>
                  <button className="delete-btn" onClick={() => deleteTask(index)}>
                    Delete
                  </button>
                </li>
              ))}
            </ol>

            <hr className="divider" />

            <button className="clear-btn" onClick={clearAll}>
              Clear All
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default App
