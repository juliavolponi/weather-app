import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [city, setCity] = useState('');

  return (
  <section>
    <input type="text" onChange={(e) => setCity(e.target.value)}/>
    <button>Search</button>
  </section>
  )
}

export default App
