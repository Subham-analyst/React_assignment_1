import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(new Date())
  const [is24h, setIs24h] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setTime(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const pad = (n) => n.toString().padStart(2, '0')

  const h = time.getHours()
  const m = time.getMinutes()
  const s = time.getSeconds()

  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

  const dateStr = `${days[time.getDay()]}, ${months[time.getMonth()]} ${time.getDate()}, ${time.getFullYear()}`

  let hours, ampm
  if (is24h) {
    hours = pad(h)
    ampm = ''
  } else {
    const h12 = h % 12 || 12
    hours = pad(h12)
    ampm = h >= 12 ? 'PM' : 'AM'
  }

  return (
    <div className="clock" onClick={() => setIs24h((p) => !p)}>
      <div className="time">
        {hours}:{pad(m)}:{pad(s)}
        {!is24h && <span className="ampm">{ampm}</span>}
      </div>
      <div className="date">{dateStr}</div>
      <div className="hint">click to toggle 12h / 24h</div>
    </div>
  )
}

export default App
