import React from 'react'
import { TiMediaPlay } from "react-icons/ti";
import raketa from "./images/raceta.png"
import icon1 from "./images/icon1.png"
import icon2 from "./images/icon2.png"
import icon3 from "./images/icon3.png"
import icon4 from "./images/icon4.png"
import "./Hero.css"

const Hero = () => {
    return (
        <div className='hero'>
            <div className="container">
                <div className="hero__container">
                    <div className="hero__box">
                        <div className="hero__box__two">
                            <p className="hero__text">Next generation platform</p>
                            <h1 className="hero__title">Artificial intelligence & Cyber security</h1>
                            <p className="hero_text__two">
                                Lorem ipsum is placeholder text commonly used
                                in the graphic, print, and publishing industries for previewing layouts
                                and visual mockups.
                            </p>
                            <div className='hero__btn__box'>
                                <button className="hero__btn">
                                    <a href="#" className="hero__link">Get Started</a>
                                </button>
                                <button className="hero__btn__two">
                                    <a href="https://www.youtube.com/results?search_query=Artificial+Intelligence" className="hero__link">
                                        <TiMediaPlay className='hero__icon'/> Watch Video
                                    </a>
                                </button>
                            </div>
                        </div>
                        <img className='hero__img' src={raketa} alt="Raketa" />
                    </div>
                    
                    <div className="hero__marquee-container">
                        <div className="hero__marquee">
                            <img className="hero__icon__img" src={icon1} alt="Icon" />
                            <img className="hero__icon__img" src={icon2} alt="Icon" />
                            <img className="hero__icon__img" src={icon3} alt="Icon" />
                            <img className="hero__icon__img" src={icon4} alt="Icon" />
                            {/* Duplicate for seamless animation */}
                            <img className="hero__icon__img" src={icon1} alt="Icon" />
                            <img className="hero__icon__img" src={icon2} alt="Icon" />
                            <img className="hero__icon__img" src={icon3} alt="Icon" />
                            <img className="hero__icon__img" src={icon4} alt="Icon" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Hero