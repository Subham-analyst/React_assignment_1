import './StudentCard.css';

function StudentCard({ name, rollNumber, course, email }) {
  return (
    <div className="student-card">
      <div className="student-avatar">
        {name.charAt(0).toUpperCase()}
      </div>
      <div className="student-info">
        <h2 className="student-name">{name}</h2>
        <p><span className="label">Roll No:</span> {rollNumber}</p>
        <p><span className="label">Course:</span> {course}</p>
        <p><span className="label">Email:</span> {email}</p>
      </div>
    </div>
  );
}

export default StudentCard;
