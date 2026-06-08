import StudentCard from './components/StudentCard';
import './App.css';

const students = [
  {
    name: 'subham raj',
    rollNumber: 59,
    course: 'front-end',
    email: 'subhamraj@example.com',
  },
  {
    name: 'anurag  kumar',
    rollNumber: 51,
    course: 'front-end',
    email: 'anuragkumar@example.com',
  },
  {
    name: 'bisnu kumr',
    rollNumber: 48,
    course: 'front-end',
    email: 'bisnukumar@example.com'
  },
];

function App() {
  return (
    <div className="app">
      <h1 className="title">Student Profile Cards</h1>
      <div className="cards-container">
        {students.map((student) => (
          <StudentCard
            key={student.rollNumber}
            name={student.name}
            rollNumber={student.rollNumber}
            course={student.course}
            email={student.email}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
