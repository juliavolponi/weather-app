import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

 function App() {
  // state to handle what the user is searching
  const [city, setCity] = useState('');
  
  // state to store the city informationnul the user searched
  const [weatherData, setWeatherData] = useState(null);

  async function handleSearch() {
    const response = await fetch(`http://localhost:3000/weather?city=${city}`);
    const data = await response.json();
    setWeatherData(data);

  }

  return (
  <section>
    <input type="text" value={city} onChange={(e) => setCity(e.target.value)}/>
    <button onClick={handleSearch}>Search</button>
    {weatherData && (
    <div>
      <h2>{weatherData.name}</h2>
      <p>{weatherData.main.temp}</p>
      <p>{weatherData.weather[0].description}</p>
    </div>
    )}
  </section>
  )
}

export default App
