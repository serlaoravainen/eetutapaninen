import React from 'react';
import './About.css';

const About = () => {
    return (
        <section className="about container" id="about">
            <h2>The Lifestyle</h2>
            <div className="about-grid">
                <div className="card">
                    <h3>The Bowl</h3>
                    <p>
                        A culinary masterpiece, seasoned by time and neglect.
                        The same bowl has served Eetu for years, developing a unique
                        patina of flavor that Michelin chefs can only dream of.
                    </p>
                </div>
                <div className="card">
                    <h3>Hygiene</h3>
                    <p>
                        Why shower when you can spin? Eetu prioritizes efficiency.
                        Every minute spent in the shower is a minute not playing Reactoonz.
                        The natural musk is a deterrent to social interaction, allowing for more focus.
                    </p>
                </div>
                <div className="card highlight">
                    <h3>Kelan Tuki</h3>
                    <p>
                        Proudly sponsored by the Finnish Government.
                        Eetu maximizes his ROI by investing 100% of his welfare checks
                        back into the economy (online casinos).
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;
