import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="glitch" data-text="EETU TAPANINEN">EETU TAPANINEN</h1>
                <h2 className="subtitle">PROFESSIONAL DEGENERATE</h2>
                <p className="tagline">Slots. Hygiene. The Bowl.</p>
                <div className="cta-container">
                    <button onClick={() => document.getElementById('gambling').scrollIntoView({ behavior: 'smooth' })}>
                        DONATE TO THE CAUSE
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
