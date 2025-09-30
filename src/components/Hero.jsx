import React from 'react';

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-overlay">
                <h1>Привет, я Александр Бовтрюк</h1>
                <p>Веб-программист</p>
            </div>
            <a href="#about" className="scroll-down">↓</a>
        </section>
    );
};

export default Hero;
