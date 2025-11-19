import React from 'react';
import './Workout.css';

const Workout = () => {
    return (
        <section className="workout container" id="fitness">
            <h2>Physical Fitness</h2>
            <div className="stats-container">
                <div className="stat-row">
                    <span className="stat-label">Right Arm Strength</span>
                    <div className="stat-bar-container">
                        <div className="stat-bar right-arm" style={{ width: '99%' }}></div>
                    </div>
                    <span className="stat-value">LVL 99 (MAX)</span>
                </div>

                <div className="stat-row">
                    <span className="stat-label">Left Arm Strength</span>
                    <div className="stat-bar-container">
                        <div className="stat-bar left-arm" style={{ width: '1%' }}></div>
                    </div>
                    <span className="stat-value">LVL 1</span>
                </div>

                <div className="stat-row">
                    <span className="stat-label">Cardio</span>
                    <div className="stat-bar-container">
                        <div className="stat-bar cardio" style={{ width: '5%' }}></div>
                    </div>
                    <span className="stat-value">LVL 5 (Walking to fridge)</span>
                </div>
            </div>

            <div className="inventory-grid">
                <div className="inventory-item critical">
                    <div className="inv-icon">🧻</div>
                    <div className="inv-name">Tissues</div>
                    <div className="inv-status">CRITICAL LOW</div>
                </div>
                <div className="inventory-item empty">
                    <div className="inv-icon">🧴</div>
                    <div className="inv-name">Lotion</div>
                    <div className="inv-status">EMPTY</div>
                </div>
                <div className="inventory-item active">
                    <div className="inv-icon">🕵️</div>
                    <div className="inv-name">Incognito Mode</div>
                    <div className="inv-status">ACTIVE (16h/day)</div>
                </div>
            </div>
        </section>
    );
};

export default Workout;
