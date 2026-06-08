import StudentItem from './StudentItem'

function StudentList({ students, onDelete }) {
  if (students.length === 0) return <p>No students found.</p>

  return (
    <div>
      <h2>Student List ({students.length})</h2>
      {students.map(s => (
        <StudentItem key={s.roll} student={s} onDelete={onDelete} />
      ))}
    </div>
  )
}

export default StudentList
