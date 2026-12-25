import { useState } from 'react'
import './App.css'

const COUNTRIES = [
  { code: 'MY', name: 'Malaysia' },
  { code: 'ID', name: 'Indonesia' },
  { code: 'SG', name: 'Singapore' },
  { code: 'BN', name: 'Brunei' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'AU', name: 'Australia' },
  { code: 'US', name: 'United States' },
  { code: 'IN', name: 'India' },
  { code: 'JP', name: 'Japan' },
  { code: 'KR', name: 'South Korea' },
]

export default function App() {
  const [country, setCountry] = useState('MY')

  return (
    <div className="app">
      <h1>Mathlytik</h1>
      <p>Gamified math for national exams</p>
      <label>
        Country:
        <select value={country} onChange={e => setCountry(e.target.value)}>
          {COUNTRIES.map(c => (
            <option key={c.code} value={c.code}>{c.name}</option>
          ))}
        </select>
      </label>
      <p>Selected: {country}</p>
    </div>
  )
}
