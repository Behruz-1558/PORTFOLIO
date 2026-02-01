import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';

import './SmallProject.css';

// import required modules
import { Grid, Pagination } from 'swiper/modules';

function SmallProject() {
    return (

            <div className="Works">
                <h1 className='apps-title'><span>#</span>small-projects</h1>
                <Swiper
                    slidesPerView={3}
                    grid={{
                        rows: 2,
                    }}
                    spaceBetween={30}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[Grid, Pagination]}
                    className="mySwiper"
                >
                    <SwiperSlide>
                        {/* Card 1 */}
                        <div className="project-card">
                            <div className="project-title">
                                <span className="project-tags">Discord.js TS JS</span>
                            </div>
                            <div className="project-text">
                                <h3 className="project-title2">Bot boilerplate</h3>
                                <p className="project-desc">
                                    Start creating scalable discord.js bot with typescript in seconds
                                </p>

                                <a href="https://github.com/" className="project-btn" target="_blank">
                                    Github <span className="arrow">↗</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        {/* Card 2 */}
                        <div className="project-card">
                            <div className="project-title">
                                <span className="project-tags">VUE CSS JS</span>
                            </div>
                            <div className="project-text">
                                <h3 className="project-title2">My blog</h3>
                                <p className="project-desc">
                                    Front-end of my future blog website written in vue
                                </p>

                                <a href="https://github.com/" className="project-btn" target="_blank">
                                    Github <span className="arrow">↗</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        {/* Card 3 */}
                        <div className="project-card">
                            <div className="project-title">
                                <span className="project-tags">Figma</span>
                            </div>
                            <div className="project-text">
                                <h3 className="project-title2">Chess pro</h3>
                                <p className="project-desc">
                                    Figma landing page about service for viewing chess tournaments
                                </p>

                                <a href="https://figma.com/" className="project-btn" target="_blank">
                                    Figma <span className="arrow">↗</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        {/* Card 1 */}
                        <div className="project-card">
                            <div className="project-title">
                                <span className="project-tags">Discord.js TS JS</span>
                            </div>
                            <div className="project-text">
                                <h3 className="project-title2">Bot boilerplate</h3>
                                <p className="project-desc">
                                    Start creating scalable discord.js bot with typescript in seconds
                                </p>

                                <a href="https://github.com/" className="project-btn" target="_blank">
                                    Github <span className="arrow">↗</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        {/* Card 2 */}
                        <div className="project-card">
                            <div className="project-title">
                                <span className="project-tags">VUE CSS JS</span>
                            </div>
                            <div className="project-text">
                                <h3 className="project-title2">My blog</h3>
                                <p className="project-desc">
                                    Front-end of my future blog website written in vue
                                </p>

                                <a href="https://github.com/" className="project-btn" target="_blank">
                                    Github <span className="arrow">↗</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        {/* Card 3 */}
                        <div className="project-card">
                            <div className="project-title">
                                <span className="project-tags">Figma</span>
                            </div>
                            <div className="project-text">
                                <h3 className="project-title2">Chess pro</h3>
                                <p className="project-desc">
                                    Figma landing page about service for viewing chess tournaments
                                </p>

                                <a href="https://figma.com/" className="project-btn" target="_blank">
                                    Figma <span className="arrow">↗</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        {/* Card 1 */}
                        <div className="project-card">
                            <div className="project-title">
                                <span className="project-tags">Discord.js TS JS</span>
                            </div>
                            <div className="project-text">
                                <h3 className="project-title2">Bot boilerplate</h3>
                                <p className="project-desc">
                                    Start creating scalable discord.js bot with typescript in seconds
                                </p>

                                <a href="https://github.com/" className="project-btn" target="_blank">
                                    Github <span className="arrow">↗</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        {/* Card 2 */}
                        <div className="project-card">
                            <div className="project-title">
                                <span className="project-tags">VUE CSS JS</span>
                            </div>
                            <div className="project-text">
                                <h3 className="project-title2">My blog</h3>
                                <p className="project-desc">
                                    Front-end of my future blog website written in vue
                                </p>

                                <a href="https://github.com/" className="project-btn" target="_blank">
                                    Github <span className="arrow">↗</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        {/* Card 3 */}
                        <div className="project-card">
                            <div className="project-title">
                                <span className="project-tags">Figma</span>
                            </div>
                            <div className="project-text">
                                <h3 className="project-title2">Chess pro</h3>
                                <p className="project-desc">
                                    Figma landing page about service for viewing chess tournaments
                                </p>

                                <a href="https://figma.com/" className="project-btn" target="_blank">
                                    Figma <span className="arrow">↗</span>
                                </a>
                            </div>
                        </div>
                    </SwiperSlide>
                </Swiper>
            </div>
    )
}

export default SmallProject;


// Import Swiper React components

// Import Swiper styles



// import required modules


