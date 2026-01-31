import React from 'react'
import img from './images/foot.png'
import { HiOutlineMail } from "react-icons/hi";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { LuFacebook } from "react-icons/lu";
import { LuInstagram } from "react-icons/lu";
import { FiTwitter } from "react-icons/fi";
import { FiLinkedin } from "react-icons/fi";
import { SlSocialYoutube } from "react-icons/sl";
import './Footer.css'

const Footer = () => {
  return (
    <footer className='footer'>
        <div className="container">
            <nav className="footer__nav">
                <ul className="footer__list">
                    {/* First Column - Company Info */}
                    <li className="footer__item">
                        <img className='footer__img' src={img} alt="AI Icon" />
                        <h2 className="footer__icon__title">Artificial Intelligence</h2>
                        <p className="footer__text">
                            Lorem ipsum is placeholder text commonly used in the graphic, 
                            print, and layouts and visual mockups.
                        </p>
                        <div className="contact-info">
                            <a href="mailto:Company@gmail.com" className="footer__link__loc">
                                <HiOutlineMail /> Company@gmail.com
                            </a>
                            <a href="tel:+0643321233" className="footer__link__loc">
                                <FaPhoneVolume /> Phone: (064) 332-1233
                            </a>
                            <a href="https://maps.google.com/?q=450 Wall Street, USA, New York" 
                               className="footer__link__loc" 
                               target="_blank" 
                               rel="noopener noreferrer">
                                <FaLocationDot /> 450 Wall Street, USA, New York
                            </a>
                        </div>
                    </li>
                    
                    {/* Second Column - Information */}
                    <li className="footer__item">
                        <h3 className="footer__title">INFORMATION</h3>
                        <div className="footer-links">
                            <a href="#" className="footer__link">New Collection</a>
                            <a href="#" className="footer__link">About Store</a>
                            <a href="#" className="footer__link">Contact Us</a>
                            <a href="#" className="footer__link">Latest News</a>
                            <a href="#" className="footer__link">Our Sitemap</a>
                            <a href="#" className="footer__link">Orders History</a>
                        </div>
                    </li>
                    
                    {/* Third Column - Footer Menu */}
                    <li className="footer__item">
                        <h3 className="footer__title">FOOTER MENU</h3>
                        <div className="footer-links">
                            <a href="#" className="footer__link">New Collection</a>
                            <a href="#" className="footer__link">About Store</a>
                            <a href="#" className="footer__link">Contact Us</a>
                            <a href="#" className="footer__link">Latest News</a>
                            <a href="#" className="footer__link">Terms & Conditions</a>
                            <a href="#" className="footer__link">Purchase Theme</a>
                        </div>
                    </li>
                    
                    {/* Fourth Column - Useful Links */}
                    <li className="footer__item">
                        <h3 className="footer__title">USEFUL LINKS</h3>
                        <div className="footer-links">
                            <a href="#" className="footer__link">New Collection</a>
                            <a href="#" className="footer__link">About Store</a>
                            <a href="#" className="footer__link">Contact Us</a>
                            <a href="#" className="footer__link">Latest News</a>
                            <a href="#" className="footer__link">Terms & Conditions</a>
                            <a href="#" className="footer__link">Purchase Theme</a>
                        </div>
                    </li>
                    
                    {/* Fifth Column - About Store */}
                    <li className="footer__item">
                        <h3 className="footer__title">ABOUT THE STORE</h3>
                        <p className="footer__text">
                            Lorem ipsum is placeholder text commonly used in the graphic, 
                            print, and layouts and visual mockups.
                        </p>
                        <a href="https://www.company.com" 
                           className="footer__link__loc" 
                           target="_blank" 
                           rel="noopener noreferrer"
                           style={{marginTop: '10px'}}>
                            www.company.com
                        </a>
                        <div className="logo__box">
                            <a href="https://facebook.com" 
                               className="footer__link__brend" 
                               target="_blank" 
                               rel="noopener noreferrer"
                               aria-label="Facebook">
                                <LuFacebook />
                            </a>
                            <a href="https://instagram.com" 
                               className="footer__link__brend" 
                               target="_blank" 
                               rel="noopener noreferrer"
                               aria-label="Instagram">
                                <LuInstagram />
                            </a>
                            <a href="https://twitter.com" 
                               className="footer__link__brend" 
                               target="_blank" 
                               rel="noopener noreferrer"
                               aria-label="Twitter">
                                <FiTwitter />
                            </a>
                            <a href="https://linkedin.com" 
                               className="footer__link__brend" 
                               target="_blank" 
                               rel="noopener noreferrer"
                               aria-label="LinkedIn">
                                <FiLinkedin />
                            </a>
                            <a href="https://youtube.com" 
                               className="footer__link__brend" 
                               target="_blank" 
                               rel="noopener noreferrer"
                               aria-label="YouTube">
                                <SlSocialYoutube />
                            </a>
                        </div>
                    </li>
                </ul>
            </nav>
            
            {/* Copyright Section */}
            <div className="footer__copyright">
                <p className="copyright__text">
                    © {new Date().getFullYear()} Artificial Intelligence. All rights reserved.
                </p>
            </div>
        </div>
    </footer>
  )
}

export default Footer