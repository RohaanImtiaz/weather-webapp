import { Routes, Route } from 'react-router'
import { HomePage } from './pages/HomePage'
import { About } from './pages/About'
import './App.css'

function App() {

  return (
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="about" element={<About />} />
    </Routes>
  )
}

export default App
