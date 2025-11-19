import React from 'react';
import './Diet.css';

const Diet = () => {
    return (
        <section className="diet container" id="diet">
            <h2>Nutritional Intake</h2>
            <div className="diet-grid">
                <div className="diet-item">
                    <div className="icon">🍕</div>
                    <h3>Roiskeläppä</h3>
                    <p className="desc">Microwave Pizza. Served lukewarm.</p>
                    <ul className="stats">
                        <li>Grease: 110%</li>
                        <li>Nutrition: -5%</li>
                        <li>Cost: 1.50€</li>
                    </ul>
                </div>
                <div className="diet-item">
                    <div className="icon">⚡</div>
                    <h3>Megaforce</h3>
                    <p className="desc">The nectar of the gods.</p>
                    <ul className="stats">
                        <li>Caffeine: Yes</li>
                        <li>Heart Palpitations: Frequent</li>
                        <li>Sleep: Optional</li>
                    </ul>
                </div>
                <div className="diet-item">
                    <div className="icon">🚬</div>
                    <h3>L&M Blue</h3>
                    <p className="desc">Breakfast, Lunch, and Dinner.</p>
                    <ul className="stats">
                        <li>Lung Capacity: Decreasing</li>
                        <li>Cool Factor: 0</li>
                        <li>Smell: Permanent</li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default Diet;
