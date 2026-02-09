import { NavLink } from 'react-router'
import './Header.css'

export function Header() {
  return (
    <div className="header">
      <div className="left-section">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "nav-btn active" : "nav-btn"
          }>Home</NavLink>

        <NavLink
          to="/about"
          className={({ isActive }) =>
            isActive ? "nav-btn active" : "nav-btn"
          }>About</NavLink>
      </div >

      <div className="right-section">
        <div className="search-box">
          <input type="text" placeholder="Type City, Zip Code" />
          <button className="search-btn"></button>
        </div>
      </div>
    </div >
  )
}