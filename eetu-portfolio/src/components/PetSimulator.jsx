import React, { useState, useEffect } from 'react';
import './PetSimulator.css';

const PetSimulator = () => {
    const [stats, setStats] = useState({
        hunger: 50, // 0-100 (100 is starving)
        gamblingUrge: 0, // 0-100 (100 is angry)
        pressure: 0, // 0-100 (100 is... urgent)
    });
    const [message, setMessage] = useState("Eetu is existing.");
    const [isPrivateTime, setIsPrivateTime] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            if (isPrivateTime) return;

            setStats(prev => ({
                hunger: Math.min(prev.hunger + 2, 100),
                gamblingUrge: Math.min(prev.gamblingUrge + 5, 100),
                pressure: Math.min(prev.pressure + 3, 100),
            }));
        }, 1000);
        return () => clearInterval(interval);
    }, [isPrivateTime]);

    const getMood = () => {
        if (isPrivateTime) return '🫣';
        if (stats.gamblingUrge > 80) return '😡';
        if (stats.hunger > 80) return '🤤';
        if (stats.pressure > 80) return '😣';
        return '😐';
    };

    const feed = () => {
        setStats(prev => ({ ...prev, hunger: Math.max(0, prev.hunger - 30) }));
        setMessage("Mmm... Roiskeläppä.");
    };

    const giveSlots = () => {
        setStats(prev => ({ ...prev, gamblingUrge: 0 }));
        setMessage("Gambling urge satisfied (for now).");
    };

    const privateTime = () => {
        setIsPrivateTime(true);
        setMessage("DO NOT DISTURB.");
        setTimeout(() => {
            setStats(prev => ({ ...prev, pressure: 0 }));
            setIsPrivateTime(false);
            setMessage("Relieved.");
        }, 3000);
    };

    const takeBowl = () => {
        setStats(prev => ({ ...prev, gamblingUrge: 100 }));
        setMessage("YOU TOOK THE BOWL! I AM ANGRY!");
    };

    return (
        <section className="pet-simulator container" id="pet">
            <h2>Eetu Pet Simulator</h2>
            <div className={`pet-display ${isPrivateTime ? 'shaking' : ''} ${stats.gamblingUrge > 80 ? 'angry' : ''}`}>
                <div className="pet-emoji">{getMood()}</div>
            </div>

            <div className="stats-bars">
                <div className="stat-bar-row">
                    <label>Hunger</label>
                    <progress value={stats.hunger} max="100" className={stats.hunger > 80 ? 'critical' : ''}></progress>
                </div>
                <div className="stat-bar-row">
                    <label>Gambling Urge</label>
                    <progress value={stats.gamblingUrge} max="100" className={stats.gamblingUrge > 80 ? 'critical' : ''}></progress>
                </div>
                <div className="stat-bar-row">
                    <label>Pressure</label>
                    <progress value={stats.pressure} max="100" className={stats.pressure > 80 ? 'critical' : ''}></progress>
                </div>
            </div>

            <div className="actions">
                <button onClick={feed} disabled={isPrivateTime}>🍕 Feed Pizza</button>
                <button onClick={giveSlots} disabled={isPrivateTime}>🎰 Give Slots</button>
                <button onClick={privateTime} disabled={isPrivateTime}>🧴 Private Time</button>
                <button onClick={takeBowl} disabled={isPrivateTime} className="danger">🚫 Take Bowl</button>
            </div>

            <div className="pet-message">{message}</div>
        </section>
    );
};

export default PetSimulator;
