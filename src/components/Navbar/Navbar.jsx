import React from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {


    return (
        <div className="container">
            <div className="Navbar">
                <nav>
                    <div className="Logo">
                        <div className="logo-img">
                            <img src="./img/Logo.png" alt="" />
                        </div>
                        <h1>BiXeY</h1>
                    </div>
                    <ul className="nav-links">

                        <li><NavLink to="/"><span>#</span>home</NavLink></li>
                        <li><NavLink to="/works"><span>#</span>works</NavLink></li>
                        <li><NavLink to="/about-me"><span>#</span>about-me</NavLink></li>
                        <li><NavLink to="/contacts"><span>#</span>contacts</NavLink></li>
                    <div className="lang-select">
                        <select id="language">
                            <option value="en">EN</option>
                            <option value="ru">RU</option>
                            <option value="uz">UZ</option>
                        </select>
                    </div>
                    </ul>
                    <div className="burger" onClick={() => setIsOpen(!isOpen)}>
                        <div className="line1"></div>
                        <div className="line2"></div>
                        <div className="line3"></div>
                    </div>
                </nav>
            </div>
        </div >
    )
}

export default Navbar