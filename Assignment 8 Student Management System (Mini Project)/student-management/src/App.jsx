import { useState } from 'react'
import './App.css'
import StudentForm from './components/StudentForm'
import StudentList from './components/StudentList'
import SearchBar from './components/SearchBar'

function App() {
  const [students, setStudents] = useState([
    { name: 'Alice', roll: '101', course: 'Computer Science' },
    { name: 'Bob', roll: '102', course: 'Mathematics' },
  ])
  const [search, setSearch] = useState('')

  function handleAdd(student) {
    setStudents([...students, student])
  }

  function handleDelete(roll) {
    setStudents(students.filter(s => s.roll !== roll))
  }

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <h1>Student Management System</h1>
      <StudentForm onAdd={handleAdd} />
      <SearchBar search={search} onSearchChange={setSearch} />
      <StudentList students={filtered} onDelete={handleDelete} />
    </div>
  )
}

export default App
