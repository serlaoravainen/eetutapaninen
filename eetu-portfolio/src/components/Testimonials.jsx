import React from 'react';
import './Testimonials.css';

const Testimonials = () => {
    return (
        <section className="testimonials container" id="testimonials">
            <h2>What People Say</h2>
            <div className="testimonials-grid">
                <div className="testimonial-card">
                    <div className="quote">"He smells like old cheese and disappointment."</div>
                    <div className="author">- Mom</div>
                </div>
                <div className="testimonial-card">
                    <div className="quote">"Rent is 3 months late. I'm calling the police."</div>
                    <div className="author">- Landlord</div>
                </div>
                <div className="testimonial-card">
                    <div className="quote">"Your benefits have been suspended due to 'excessive gambling'."</div>
                    <div className="author">- Kela</div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
