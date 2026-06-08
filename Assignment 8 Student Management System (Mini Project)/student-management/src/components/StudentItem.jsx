function StudentItem({ student, onDelete }) {
  return (
    <div className="student-item">
      <span><strong>{student.name}</strong> | Roll: {student.roll} | Course: {student.course}</span>
      <button onClick={() => onDelete(student.roll)}>Delete</button>
    </div>
  )
}

export default StudentItem
