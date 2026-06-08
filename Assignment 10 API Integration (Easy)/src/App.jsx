import { useState, useEffect } from 'react'
import './App.css'

const indianUsers = [
  { name: 'Aarav Sharma', email: 'aarav.sharma@gmail.com', phone: '9876543210' },
  { name: 'Ananya Patel', email: 'ananya.patel@yahoo.com', phone: '8765432109' },
  { name: 'Arjun Verma', email: 'arjun.verma@outlook.com', phone: '7654321098' },
  { name: 'Diya Singh', email: 'diya.singh@gmail.com', phone: '6543210987' },
  { name: 'Ishaan Gupta', email: 'ishaan.gupta@rediffmail.com', phone: '5432109876' },
  { name: 'Kavya Reddy', email: 'kavya.reddy@gmail.com', phone: '4321098765' },
  { name: 'Rohan Joshi', email: 'rohan.joshi@yahoo.com', phone: '3210987654' },
  { name: 'Sanya Kapoor', email: 'sanya.kapoor@gmail.com', phone: '2109876543' },
  { name: 'Vivaan Malhotra', email: 'vivaan.malhotra@outlook.com', phone: '1098765432' },
  { name: 'Priya Nair', email: 'priya.nair@gmail.com', phone: '9988776655' },
]

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then((data) => {
        const merged = data.map((u, i) => ({
          ...u,
          name: indianUsers[i]?.name || u.name,
          email: indianUsers[i]?.email || u.email,
          phone: indianUsers[i]?.phone || u.phone,
        }))
        setUsers(merged)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const filtered = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <div className="status">Loading users...</div>
  if (error) return <div className="status error">Error: {error}</div>

  return (
    <div className="container">
      <h1>Indian Users</h1>
      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search"
      />
      <div className="grid">
        {filtered.map((user) => (
          <div key={user.id} className="card">
            <h2>{user.name}</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Phone:</strong> {user.phone}</p>
          </div>
        ))}
      </div>
      {filtered.length === 0 && <p className="no-results">No users found.</p>}
    </div>
  )
}

export default App
