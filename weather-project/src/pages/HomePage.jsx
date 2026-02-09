import axios from 'axios'
import { useState, useEffect } from 'react'
import { Header } from '../components/Header'
import './HomePage.css'

export function HomePage() {
  const [weather, setWeather] = useState({
    current: {
      precipitation: 0,
      wind_speed_10m: 0,
      relative_humidity_2m: 0,
      temperature_2m: 0,
      is_day: 0
    }
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('https://api.open-meteo.com/v1/forecast?latitude=31.4155&longitude=73.0897&current=precipitation,wind_speed_10m,relative_humidity_2m,temperature_2m,is_day&timezone=auto')
      .then(response => {
        setWeather(response.data)
        setLoading(false)
        console.log(response.data)
      })
  }, [])

  const isNight = weather.current.is_day === 0

  return (
    <>
      <Header />

      <div className={`home-main-container ${isNight ? 'night-mode' : 'day-mode'}`}>
        <div className="weather-background">
          <div className="floating-orb orb-1"></div>
          <div className="floating-orb orb-2"></div>
          <div className="floating-orb orb-3"></div>
        </div>

        <div className={`home-container ${loading ? 'loading' : 'loaded'}`}>
          <div className="weather-card-header">
            <div className="location-badge">
              <svg className="location-pin" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="home-city">Faisalabad, PK</span>
            </div>
            <div className="time-indicator">
              {isNight ? 'Night' : 'Day'}
            </div>
          </div>

          <div className="temperature-display">
            <div className="temp-wrapper">
              <span className="home-temperature">{Math.round(weather.current.temperature_2m)}</span>
              <span className="temp-unit">°C</span>
            </div>
            <div className="feels-like">
              Feels like {Math.round(weather.current.temperature_2m - 2)}°C
            </div>
          </div>

          <div className="home-weather-logo">
            <div className="weather-image-wrapper">
              {isNight ? (
                <svg className="weather-svg" viewBox="0 0 200 200" fill="none">
                  <path d="M100 40C77.9086 40 60 57.9086 60 80C60 102.091 77.9086 120 100 120C122.091 120 140 102.091 140 80C140 57.9086 122.091 40 100 40Z" fill="url(#moonGradient)" />
                  <circle cx="115" cy="65" r="8" fill="rgba(255,255,255,0.3)" />
                  <circle cx="95" cy="75" r="12" fill="rgba(255,255,255,0.2)" />
                  <circle cx="110" cy="90" r="6" fill="rgba(255,255,255,0.25)" />
                  {[...Array(8)].map((_, i) => (
                    <circle
                      key={i}
                      cx={100 + Math.cos((i * Math.PI) / 4) * 70}
                      cy={80 + Math.sin((i * Math.PI) / 4) * 70}
                      r="3"
                      fill="white"
                      opacity="0.6"
                    >
                      <animate
                        attributeName="opacity"
                        values="0.3;0.8;0.3"
                        dur="3s"
                        begin={`${i * 0.3}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  ))}
                  <defs>
                    <linearGradient id="moonGradient" x1="60" y1="40" x2="140" y2="120">
                      <stop offset="0%" stopColor="#f0f4f8" />
                      <stop offset="100%" stopColor="#d1dce5" />
                    </linearGradient>
                  </defs>
                </svg>
              ) : (
                <svg className="weather-svg" viewBox="0 0 200 200" fill="none">
                  <circle cx="100" cy="100" r="35" fill="url(#sunGradient)" />
                  {[...Array(12)].map((_, i) => {
                    const angle = (i * 30 * Math.PI) / 180;
                    const x1 = 100 + Math.cos(angle) * 45;
                    const y1 = 100 + Math.sin(angle) * 45;
                    const x2 = 100 + Math.cos(angle) * 65;
                    const y2 = 100 + Math.sin(angle) * 65;
                    return (
                      <line
                        key={i}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="url(#rayGradient)"
                        strokeWidth="4"
                        strokeLinecap="round"
                      >
                        <animate
                          attributeName="opacity"
                          values="1;0.5;1"
                          dur="2s"
                          begin={`${i * 0.1}s`}
                          repeatCount="indefinite"
                        />
                      </line>
                    );
                  })}
                  <defs>
                    <linearGradient id="sunGradient" x1="65" y1="65" x2="135" y2="135">
                      <stop offset="0%" stopColor="#FDB813" />
                      <stop offset="100%" stopColor="#FF8C42" />
                    </linearGradient>
                    <linearGradient id="rayGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FDB813" />
                      <stop offset="100%" stopColor="#FFD93D" />
                    </linearGradient>
                  </defs>
                  <animateTransform
                    attributeName="transform"
                    attributeType="XML"
                    type="rotate"
                    from="0 100 100"
                    to="360 100 100"
                    dur="20s"
                    repeatCount="indefinite"
                  />
                </svg>
              )}
            </div>
          </div>

          <div className="weather-description">
            <h3>{isNight ? 'Clear Night' : 'Sunny Day'}</h3>
            <p>Perfect weather conditions</p>
          </div>

          <div className="home-weather-stats-container">
            <div className="weather-stat-item">
              <div className="stat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-value">{weather.current.precipitation}mm</div>
                <div className="stat-label">Precipitation</div>
              </div>
            </div>

            <div className="weather-stat-item">
              <div className="stat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-value">{weather.current.relative_humidity_2m}%</div>
                <div className="stat-label">Humidity</div>
              </div>
            </div>

            <div className="weather-stat-item">
              <div className="stat-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
              <div className="stat-content">
                <div className="stat-value">{weather.current.wind_speed_10m}km/h</div>
                <div className="stat-label">Wind Speed</div>
              </div>
            </div>
          </div>

          <div className="last-updated">
            Last updated: {new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </div>
        </div>
      </div>
    </>
  )
}