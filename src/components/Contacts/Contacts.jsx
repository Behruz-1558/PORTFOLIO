import React from 'react'
import './Contacts.css'
function Contacts() {
  return (
    <div className="container">
        <div className="contacts">
            <div className="title">
                <h1><span>#</span>contacts</h1>
                <div className="line"></div>
            </div>
            <div className="contact-main">
                <div className="contact-text">
                    I’m interested in freelance opportunities. However, if you have other request or question, don’t hesitate to contact me
                </div>
                <div className="contact-box">
                    <h2>Message me here</h2>
                    <p><span><img src="./icon/Github.png" alt="" /></span>Behruz-1558</p>
                    <p><span><img src="./icon/Telegram.png" alt="" /></span>@yuldashev1558</p>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Contacts