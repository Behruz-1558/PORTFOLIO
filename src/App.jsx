import React from 'react'
import Navbar from './components/Navbar/Navbar.jsx'
import Home from './Pages/Home/Home.jsx'
import Works from './Pages/Works/Works.jsx'
import Footer from './components/Footer/Footer.jsx'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import "./App.css"
function App() {
  return (
    <>
      <div className="contact">
        <div className="lines"></div>
        <a href="https://github.com/Behruz-1558" target="_blank" rel="noopener noreferrer"><img src="./icon/Github.png" alt="" /></a>
        <a href="http://t.me/yuldashev1558" target="_blank" rel="noopener noreferrer"><img src="./icon/Telegram.png" alt="" /></a>
        <a href="https://mail.google.com/mail/yuldashev1558@gmail.com" target="_blank" rel="noopener noreferrer"><img src="./icon/Email.svg" alt="" /></a>
      </div>
      <div className="burger-menu">
        <div className="close">
          <div className="close-line1"></div>
          <div className="close-line2"></div>
        </div>
        <ul className="nav-links2">
          <li><a href="#"><span>#</span>home</a></li>
          <li><a href="#"><span>#</span>works</a></li>
          <li><a href="#"><span>#</span>about-me</a></li>
          <li><a href="#"><span>#</span>contacts</a></li>
          <div className="lang-select2">
            <select id="language2">
              <option value="en">EN</option>
              <option value="ru">RU</option>
              <option value="uz">UZ</option>
            </select>
          </div>
          <div className="burger-link">
            <a href="https://github.com/Behruz-1558" target="_blank" rel="noopener noreferrer"><img src="./icon/Github.png" alt="" /></a>
            <a href="http://t.me/yuldashev1558" target="_blank" rel="noopener noreferrer"><img src="./icon/Telegram.png" alt="" /></a>
            <a href="https://mail.google.com/mail/yuldashev1558@gmail.com" target="_blank" rel="noopener noreferrer"><img src="./icon/Email.svg" alt="" /></a>
          </div>

        </ul>
      </div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
