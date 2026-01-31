import React from 'react'
import ai from "./images/ai.png"
import s1 from "./images/s1.png"
import s2 from "./images/s2.png"
import s3 from "./images/s3.png"
import s4 from "./images/s4.png"
import s5 from "./images/s5.png"
import clients from "./images/clients.png"
import "./Section.css"

const Section = () => {
    return (
        <section>
            <div className="container">
                <div className="section__container">
                    {/* AI Section - Original structure */}
                    <div className="ai">
                        <img src={ai} alt="AI Technology" className="ai__img" />
                        <div className="ai__box">
                            <h2 className="ai__title">Apply AI, Deep Learning and Data Science to solve</h2>
                            <p className="ai__text">
                                Lorem ipsum is placeholder text commonly used in the
                                graphic, print, and publishing industries for previewing layouts and visual mockups.
                            </p>
                            <button className="ai__btn">
                                <a href="#" className="ai__link">Learn More</a>
                            </button>
                        </div>
                    </div>
                    
                    {/* Slider Section - Original structure */}
                    <ul className="slider__list">
                        <li className="slider__item">
                            <img src={s1} alt="Global Agency Awards" className="slider__img" />
                            <h2 className="slider__title">Naxly as the Winners in Global Agency Awards</h2>
                            <p className="slider__text">
                                Lorem ipsum is placeholder text commonly used in
                                print, and publishing industries for previewing layouts and visual mockups.
                            </p>
                        </li>
                        <li className="slider__item">
                            <img src={s2} alt="Expert Perspective" className="slider__img" />
                            <h2 className="slider__title">Expert Prespective Agency Awards</h2>
                            <p className="slider__text">
                                Lorem ipsum is placeholder text commonly used in
                                print, and publishing industries for previewing layouts and visual mockups.
                            </p>
                        </li>
                        <li className="slider__item">
                            <img src={s3} alt="Business Perspective" className="slider__img" />
                            <h2 className="slider__title">Business Prespective Global Agency Awards</h2>
                            <p className="slider__text">
                                Lorem ipsum is placeholder text commonly used in
                                print, and publishing industries for previewing layouts and visual mockups.
                            </p>
                        </li>
                        <li className="slider__item">
                            <img src={s4} alt="Value for Results" className="slider__img" />
                            <h2 className="slider__title">Value for Results in Global Agency Awards</h2>
                            <p className="slider__text">
                                Lorem ipsum is placeholder text commonly used in
                                print, and publishing industries for previewing layouts and visual mockups.
                            </p>
                        </li>
                        <li className="slider__item">
                            <img src={s5} alt="Global Experience" className="slider__img" />
                            <h2 className="slider__title">Global Experience in Agency Awards</h2>
                            <p className="slider__text">
                                Lorem ipsum is placeholder text commonly used in
                                print, and publishing industries for previewing layouts and visual mockups.
                            </p>
                        </li>
                    </ul>
                    
                    {/* Clients Section - Original structure */}
                    <div className="clients">
                        <div className="clients__box">
                            <h2 className="clients__title">What our clients say about our awesome solutions</h2>
                            <p className="clients__text">
                                To take a trivial example, which of us ever undertakes laborious
                                physical exercise, except to obtain some advantage from it who do not know.
                            </p>
                            <p className="clients__text__two">
                                Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing.
                            </p>
                            <p className="clients__text__two">
                                Lorem ipsum is placeholder text commonly used in the graphic, print, and publishing.
                            </p>
                            <p className="clients__text">
                                Lorem ipsum is placeholder text commonly used in the
                                graphic, print, and publishing industries for previewing layouts and visual mockups.
                            </p>
                        </div>
                        <img src={clients} alt="Client Testimonials" className='clients__img' />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Section