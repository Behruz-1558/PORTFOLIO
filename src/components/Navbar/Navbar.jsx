import React from 'react'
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
                        <li><a href="#"><span>#</span>home</a></li>
                        <li><a href="#"><span>#</span>works</a></li>
                        <li><a href="#"><span>#</span>about-me</a></li>
                        <li><a href="#"><span>#</span>contacts</a></li>
                    <div className="lang-select">
                        <select id="language">
                            <option value="en">EN</option>
                            <option value="ru">RU</option>
                            <option value="uz">UZ</option>
                        </select>
                    </div>
                    </ul>
                    <div className="burger">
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