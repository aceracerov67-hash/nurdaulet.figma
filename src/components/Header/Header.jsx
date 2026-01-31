import React, { useState, useEffect } from 'react';
import icon from './images/icon.png';
import "./Header.css";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        setIsMenuOpen(false);
    };

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        const handleResize = () => {
            if (window.innerWidth > 992 && isMenuOpen) {
                closeMenu();
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, [isMenuOpen]);

    return (
        <>
            <header className={`header ${scrolled ? 'scrolled' : ''}`}>
                <div className="container">
                    <nav className='header__nav'>
                        <a className='header__title__link' href="#" onClick={closeMenu}>
                            <img className='header__img' src={icon} alt="AI Icon" />
                            <span>Artificial Intelligence</span>
                        </a>
                        
                        <ul className="header__list">
                            <li className="header__item">
                                <a className='header__link' href="#home" onClick={closeMenu}>Home</a>
                            </li>
                            <li className="header__item">
                                <a className='header__link' href="#about" onClick={closeMenu}>About</a>
                            </li>
                            <li className="header__item">
                                <a className='header__link' href="#services" onClick={closeMenu}>Services</a>
                            </li>
                            <li className="header__item">
                                <a className='header__link' href="#blog" onClick={closeMenu}>Blog</a>
                            </li>
                            <li className="header__item">
                                <a className='header__link' href="#contact" onClick={closeMenu}>Contact</a>
                            </li>
                        </ul>
                        
                        <button className='header__btn'>
                            <a className='header__link' href="#signin">Sign In</a>
                        </button>
                        
                        <button 
                            className={`burger__menu ${isMenuOpen ? 'active' : ''}`}
                            onClick={toggleMenu}
                            aria-label="Toggle menu"
                        >
                            <span className="burger__line"></span>
                            <span className="burger__line"></span>
                            <span className="burger__line"></span>
                        </button>
                    </nav>
                </div>
            </header>

            {/* Mobil menyu */}
            <div className={`menu__overlay ${isMenuOpen ? 'active' : ''}`} onClick={closeMenu}></div>
            
            <div className={`mobile__menu ${isMenuOpen ? 'active' : ''}`}>
                <ul className="mobile__list">
                    <li className="mobile__item">
                        <a className='mobile__link' href="#home" onClick={closeMenu}>Home</a>
                    </li>
                    <li className="mobile__item">
                        <a className='mobile__link' href="#about" onClick={closeMenu}>About</a>
                    </li>
                    <li className="mobile__item">
                        <a className='mobile__link' href="#services" onClick={closeMenu}>Services</a>
                    </li>
                    <li className="mobile__item">
                        <a className='mobile__link' href="#blog" onClick={closeMenu}>Blog</a>
                    </li>
                    <li className="mobile__item">
                        <a className='mobile__link' href="#contact" onClick={closeMenu}>Contact</a>
                    </li>
                </ul>
                
                <button className='mobile__btn'>
                    <a className='mobile__link' href="#signin" onClick={closeMenu}>Sign In</a>
                </button>
            </div>
        </>
    );
};

export default Header;