import { FreeMode, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import React, { useRef, useState } from 'react';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/pagination';
import './Complate.css';

function Apps() {
    return (
        <div className="container">

            <div className="Works">
                <div className="Works-title">
                    <h1><span>/</span>projects</h1>
                    <p>List of my projects</p>
                </div>



                <h1 className='apps-title'><span>#</span>complete-apps</h1>
                <Swiper
                    slidesPerView={3}
                    spaceBetween={30}
                    freeMode={true}
                    pagination={{
                        clickable: true,
                    }}
                    modules={[FreeMode, Pagination]}
                    className="mySwiper"
                >
                    <SwiperSlide>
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
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card">
                            <div className="card-img img1">
                                <img src="./img/project-img2.png" alt="" />
                            </div>
                            <h2>HTML CSS Python Flssk</h2>
                            <div className="card-text">
                                <h1>ProtectX</h1>
                                <p>Discord anti-crash bot</p>
                                <div className="btns">
                                    <button>Live</button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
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
                    </SwiperSlide>
                    <SwiperSlide>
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
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card">
                            <div className="card-img img1">
                                <img src="./img/project-img2.png" alt="" />
                            </div>
                            <h2>HTML CSS Python Flssk</h2>
                            <div className="card-text">
                                <h1>ProtectX</h1>
                                <p>Discord anti-crash bot</p>
                                <div className="btns">
                                    <button>Live</button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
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
                    </SwiperSlide>
                    <SwiperSlide>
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
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card">
                            <div className="card-img img1">
                                <img src="./img/project-img2.png" alt="" />
                            </div>
                            <h2>HTML CSS Python Flssk</h2>
                            <div className="card-text">
                                <h1>ProtectX</h1>
                                <p>Discord anti-crash bot</p>
                                <div className="btns">
                                    <button>Live</button>
                                </div>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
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
                    </SwiperSlide>


                </Swiper>
            </div>
        </div >
    )
}
export default Apps