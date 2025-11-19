import React, { useState } from 'react';
import './Gambling.css';

const SYMBOLS = ['🔴', '🔵', '🟢', '🟡', '🟣', '👽', '⚡'];
const GRID_SIZE = 5;

const Gambling = () => {
    const [grid, setGrid] = useState(Array(GRID_SIZE * GRID_SIZE).fill('❓'));
    const [balance, setBalance] = useState(500);
    const [message, setMessage] = useState('READY TO LOSE?');
    const [spinning, setSpinning] = useState(false);

    const spin = () => {
        if (balance < 10) {
            setMessage('OUT OF KELAN TUKI. GO TO SOCIAL OFFICE.');
            return;
        }

        setSpinning(true);
        setBalance(prev => prev - 10);
        setMessage('SPINNING...');

        setTimeout(() => {
            const newGrid = Array(GRID_SIZE * GRID_SIZE).fill(null).map(() =>
                SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)]
            );
            setGrid(newGrid);
            checkWin(newGrid);
            setSpinning(false);
        }, 1000);
    };

    const checkWin = (currentGrid) => {
        // Simplified win logic: count occurrences
        const counts = {};
        currentGrid.forEach(sym => {
            counts[sym] = (counts[sym] || 0) + 1;
        });

        let winAmount = 0;
        Object.entries(counts).forEach(([sym, count]) => {
            if (count >= 8) { // Reactoonz style: 5+ usually, but let's say 8 for big grid
                winAmount += count * 5;
            }
        });

        if (winAmount > 0) {
            setBalance(prev => prev + winAmount);
            setMessage(`BIG WIN! +${winAmount}€`);
        } else {
            setMessage('NO WIN. TRY AGAIN.');
        }
    };

    return (
        <section className="gambling container" id="gambling">
            <h2>Reactoonz Simulator</h2>
            <div className="slot-machine">
                <div className="balance-display">
                    <span>BALANCE: {balance}€ (KELAN TUKI)</span>
                </div>
                <div className={`grid ${spinning ? 'spinning' : ''}`}>
                    {grid.map((symbol, i) => (
                        <div key={i} className="cell">{symbol}</div>
                    ))}
                </div>
                <div className="controls">
                    <button onClick={spin} disabled={spinning || balance < 10}>
                        SPIN (10€)
                    </button>
                    <div className="message">{message}</div>
                </div>
            </div>
        </section>
    );
};

export default Gambling;
