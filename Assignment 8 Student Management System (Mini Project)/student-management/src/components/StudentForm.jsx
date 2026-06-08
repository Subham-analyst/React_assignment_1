import { useState } from 'react'

function StudentForm({ onAdd }) {
  const [name, setName] = useState('')
  const [roll, setRoll] = useState('')
  const [course, setCourse] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name || !roll || !course) return
    onAdd({ name, roll, course })
    setName('')
    setRoll('')
    setCourse('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add Student</h2>
      <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
      <input placeholder="Roll Number" value={roll} onChange={e => setRoll(e.target.value)} />
      <input placeholder="Course" value={course} onChange={e => setCourse(e.target.value)} />
      <button type="submit">Add Student</button>
    </form>
  )
}

export default StudentForm
