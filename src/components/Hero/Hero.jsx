import React from 'react'
import './Hero.css'
function Hero() {
    return (
        <div className="container">
            <div className="Hero">
                <div className="hero-text">
                    <h1>BiXeY is a <span>web designer</span> and <span>front-end developer</span></h1>
                    <p>He crafts responsive websites where technologies meet creativity</p>
                    <button>Contact me !!</button>
                </div>

                <div className="hero-imgs">
                    <div className="hero-img">
                        <img src="./img/hero-img.png" alt="" />
                    </div>
                    <div className="hero-imgunder">
                        <div className="box"></div>
                        <h2>Currently working on <span>Portfolio</span></h2>
                    </div>
                </div>
            </div>
            <div className="quote">
                <p>With great power comes great electricity bill</p>
                <span className="author">- Dr. Who</span>
            </div>

        </div>
    )
}

export default Hero