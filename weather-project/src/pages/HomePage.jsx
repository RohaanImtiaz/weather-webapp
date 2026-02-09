import axios from 'axios'
import { useState, useEffect } from 'react'
import { Header } from '../components/Header'
import dayTimeImg from '../assets/day-time.png'
import nightTimeImg from '../assets/night-time.png'
import './HomePage.css'

export function HomePage() {
  const [weather, setWeather] = useState({ current: { precipitation: 0, wind_speed_10m: 0, relative_humidity_2m: 0, temperature_2m: 0, is_day: 0 } })

  useEffect(() => {
    axios.get('https://api.open-meteo.com/v1/forecast?latitude=31.4155&longitude=73.0897&current=precipitation,wind_speed_10m,relative_humidity_2m,temperature_2m,is_day&timezone=auto')
      .then(response => {
        setWeather(response.data)
        console.log(response.data)
      })
  }, [])

  return (
    <>
      <Header />

      <div className="home-main-container">
        <div className="home-container">
          <div className="home-city">Faisalabad, PK</div>
          <div className="home-temperature">
            {weather.current.temperature_2m}<span>°C</span>
          </div>
          <div className="home-weather-text">
            {(weather.current.is_day === 0) ? 'Night Time' : 'Day Time'}
          </div>
          <div className="home-weather-logo">
            <img src={weather.current.is_day === 0 ? nightTimeImg : dayTimeImg} alt="weather" />
          </div>
          <div className="home-weather-stats-container">
            <div className="home-weather-stats">
              <div className="stat-value">{weather.current.precipitation}</div>
              <div className="stat-label">Precipitation</div>
            </div>
            <div className="home-weather-stats">
              <div className="stat-value">{weather.current.relative_humidity_2m}</div>
              <div className="stat-label">Humidity</div>
            </div>
            <div className="home-weather-stats">
              <div className="stat-value">{weather.current.wind_speed_10m}</div>
              <div className="stat-label">Wind Speed</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}