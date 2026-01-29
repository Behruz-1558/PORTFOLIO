import React from 'react'
import './Projects.css'
function Projects() {
    return (
        <div className="container">
            <div className="Projects">
                <div className="title">
                    <div className="title-text">
                        <h1><span>#</span>project</h1>
                        <div className="line"></div>
                    </div>
                    <button>View all</button>
                </div>
                <div className="project-cards">
                    <div className="card">
                        <div className="card-img img1">
                            <img src="./img/project-img.png" alt="" />
                        </div>
                        <h2>HTML CSS Python Flssk</h2>
                        <div className="card-text">
                            <h1>ChertNodes</h1>
                            <p>Minecraft servers hosting </p>
                            <div className="btns">
                                <button>Live</button>
                                <button>Cached </button>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-img img1">
                            <img src="./img/project-img2.png" alt="" />
                        </div>
                        <h2>React Express Discord.js Node.js</h2>
                        <h2>HTML CSS Python Flssk</h2>
                        <div className="card-text">
                            <h1>ProtectX</h1>
                            <p>Discord anti-crash bot</p>
                            <div className="btns">
                                <button>Live</button>
                            </div>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-img img1">
                            <img src="./img/project-img3.png" alt="" />
                        </div>
                        <h2>CSS Express Node.js</h2>
                        <div className="card-text">
                            <h1>Kahoot Answers Viewer</h1>
                            <p>Get answers to your kahoot quiz</p>
                            <div className="btns">
                                <button>Live</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Projects