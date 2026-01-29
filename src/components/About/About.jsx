import React from 'react'
import './About.css'
function About() {
    return (
        <div className="container">
            <div className="About">
                <div className="title">
                    <h1><span>#</span>about-me</h1>
                    <div className="line"></div>
                </div>
                <div className="about-main">
                    <div className="about-text">
                        <p>Hello, I’m BiXeY!</p>

                        <p>I’m a self-taught front-end developer based in Uzbekistan. I specialize in creating responsive, modern, and user-friendly websites from VS code.</p>

                        <p>Turning my creativity and technical skills into functional web experiences has been my passion for over a year. I constantly strive to learn and master the latest technologies and frameworks to deliver high-quality projects.</p>
                        <button>Read more</button>
                    </div>
                    <div className="about-img">
                        <img src="./img/About.png" alt="" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About