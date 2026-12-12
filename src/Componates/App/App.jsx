import './App.css'
import { Routes, Route } from "react-router-dom"
import AboutUs from '../../Pages/AboutUs/AboutUs'
import Gallery from '../../Pages/Gallery/Gallery'
import Home from '../../Pages/Home/Home'


function App() {

  return (
    <div className="app">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/gallery" element={<Gallery />} />
    </Routes>
    </div>
  )
}

export default App
