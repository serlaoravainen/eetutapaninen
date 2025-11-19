import React, { useState, useEffect } from 'react';
import './DebtTicker.css';

const DebtTicker = () => {
    const [debt, setDebt] = useState(12450.50);

    useEffect(() => {
        const interval = setInterval(() => {
            // Interest is high on those quick loans
            setDebt(prev => prev + 0.05);
        }, 100);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="debt-ticker">
            <div className="debt-content">
                <span className="label">CURRENT DEBT:</span>
                <span className="amount">-{debt.toFixed(2)}€</span>
                <span className="subtext">(ULOSOTTO PENDING)</span>
            </div>
        </div>
    );
};

export default DebtTicker;
