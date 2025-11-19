import React, { useState, useEffect } from 'react';
import './DrivingLicense.css';

const DrivingLicense = () => {
    const [savings, setSavings] = useState(0);
    const [status, setStatus] = useState('Saving for license...');
    const GOAL = 1500;

    useEffect(() => {
        const interval = setInterval(() => {
            setSavings(prev => {
                // Randomly add small amounts
                const next = prev + Math.random() * 5;

                // If we get too much money, spend it on slots
                if (next > 50) {
                    setStatus('Ooh, new slot bonus! Depositing...');
                    setTimeout(() => setStatus('Saving for license...'), 2000);
                    return 0;
                }
                return next;
            });
        }, 500);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="driving-license container" id="license">
            <h2>Driving License Fund</h2>
            <p className="subtitle">Goal: {GOAL}€ (Started: 2018)</p>

            <div className="progress-container">
                <div
                    className="progress-bar"
                    style={{ width: `${(savings / GOAL) * 100}%` }}
                ></div>
            </div>

            <div className="status-row">
                <span className="current-savings">{savings.toFixed(2)}€</span>
                <span className="status-text">{status}</span>
            </div>

            <div className="history">
                <p>Previous attempts:</p>
                <ul>
                    <li>2019: Spent fund on Reactoonz (0€ left)</li>
                    <li>2021: "Invested" in crypto scam (0€ left)</li>
                    <li>2023: Forgot pin code, bought pizza instead</li>
                </ul>
            </div>
        </section>
    );
};

export default DrivingLicense;
