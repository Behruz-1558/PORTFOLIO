import React from 'react'
import './Footer.css'

function Footer() {
  return (
    <div className="container">
    <footer className="footer">
      <div className="footer-top"></div>

      <div className="footer-content">
        <div className="footer-left">
          <div className="footer-name">
            <span className="logo">◻</span>
            <h3>BiXeY</h3>
            <p className="email">yuldashev1558@gmail.com</p>
          </div>
          <p className="role">Web designer and front-end developer</p>
        </div>

        <div className="footer-right">
          <h4>Media</h4>
          <div className="media-icons">
            <a href="#"><i className="icon github"><img src="./icon/Github.png" alt="" /></i></a>
            <a href="#"><i className="icon figma"><img src="./icon/Email.svg" alt="" /></i></a>
            <a href="#"><i className="icon discord"><img src="./icon/Telegram.png" alt="" /></i></a>
          </div>
        </div>
      </div>
    </footer>
    </div>
  )
}

export default Footer
