import { Header } from "../components/Header";

import { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Sparkles, Heart } from 'lucide-react';
import './About.css';

export function About() {
  const [scrollY, setScrollY] = useState(0);
  const [activeIcon, setActiveIcon] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIcon((prev) => (prev + 1) % 4);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const features = [
    {
      icon: <Sun className="feature-icon" />,
      title: "Real-Time Forecasts",
      description: "Get accurate weather updates powered by advanced meteorological data"
    },
    {
      icon: <CloudRain className="feature-icon" />,
      title: "Hourly Predictions",
      description: "Plan your day with detailed hour-by-hour weather breakdowns"
    },
    {
      icon: <Wind className="feature-icon" />,
      title: "Weather Alerts",
      description: "Stay safe with instant notifications about severe weather conditions"
    },
    {
      icon: <Sparkles className="feature-icon" />,
      title: "Beautiful Interface",
      description: "Experience weather data through stunning, intuitive visualizations"
    }
  ];

  const iconComponents = [
    <Sun className="hero-icon" key="sun" />,
    <Cloud className="hero-icon" key="cloud" />,
    <CloudRain className="hero-icon" key="rain" />,
    <Wind className="hero-icon" key="wind" />
  ];

  return (
    <>
      <Header />

      <div className="weather-about-container">
        {/* Floating Background Elements */}
        <div className="floating-background">
          <div
            className="float-icon float-icon-1"
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          >
            <Cloud className="bg-cloud" />
          </div>
          <div
            className="float-icon float-icon-2"
            style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          >
            <Sun className="bg-sun" />
          </div>
          <div
            className="float-icon float-icon-3"
            style={{ transform: `translateY(${-scrollY * 0.25}px)` }}
          >
            <CloudRain className="bg-rain" />
          </div>
        </div>

        {/* Hero Section */}
        <div className="content-wrapper">
          <div className="hero-section">
            <div className="icon-container">
              <div className="icon-wrapper">
                <div className="icon-glow"></div>
                <div className="icon-circle">
                  <div className="active-icon">
                    {iconComponents[activeIcon]}
                  </div>
                </div>
              </div>
            </div>

            <h1 className="main-title">
              About Our Weather App
            </h1>

            <p className="main-subtitle">
              Your trusted companion for staying ahead of the weather. We combine cutting-edge technology
              with beautiful design to bring you the most reliable forecasts.
            </p>
          </div>

          {/* Features Grid */}
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-content">
                  <div className="feature-icon-wrapper">
                    {feature.icon}
                  </div>
                  <div className="feature-text">
                    <h3 className="feature-title">
                      {feature.title}
                    </h3>
                    <p className="feature-description">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mission Statement */}
          <div className="mission-section">
            <div className="mission-content">
              <h2 className="mission-title">Our Mission</h2>
              <p className="mission-text">
                We believe everyone deserves access to accurate, beautiful, and easy-to-understand weather information.
                Our mission is to empower people to make informed decisions about their day, whether they're planning
                a picnic, preparing for a storm, or simply deciding what to wear.
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="stats-grid">
            {[
              { number: "50M+", label: "Active Users" },
              { number: "99.9%", label: "Accuracy Rate" },
              { number: "195", label: "Countries" }
            ].map((stat, index) => (
              <div key={index} className="stat-card">
                <div className="stat-number">
                  {stat.number}
                </div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="footer-section">
            <div className="footer-badge">
              <span>Made with</span>
              <Heart className="heart-icon" />
              <span>for weather enthusiasts everywhere</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}