import React from 'react'
import './footer.css'
import { FaGithub } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { BsYoutube } from "react-icons/bs";
import { FaTwitter } from "react-icons/fa";
const Footer = () => {
  return (
    <footer className='footer'>
      <div className='footer-container'>
        <div className='footer-brand'>
          <h3>CloudShelf</h3>
        </div>
        <div className='footer-links'>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Services</a></li>
            <li><a href="#">Contact</a></li>
          </ul>
        </div>
        <div className='footer-social'>
          <h4>Follow Us</h4>
          {/* Add social media icons/links here */}
          <FaGithub  size={30} color="white" /> &nbsp; &nbsp;
            <FaFacebook  size={30} color="white" /> &nbsp; &nbsp;
            <BsYoutube size={30} color="white" />&nbsp; &nbsp;
            <FaTwitter size={30} color="white" />
        </div>
        <div className='footer-contact'>
          <h4>Contact Us</h4>
          <p>Email: info@cloudshelf.com</p>
          <p>Phone: +123 456 7890</p>
        </div>
      </div>
      <div className='footer-bottom'>
        <p>&copy; 2025 CloudShelf. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer