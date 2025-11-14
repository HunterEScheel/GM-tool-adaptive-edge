import { useState } from "react";
import "./DiceRoller.css";

function DiceRoller() {
    const [numDice, setNumDice] = useState(1);
    const [numSides, setNumSides] = useState(20);
    const [result, setResult] = useState(null);
    const [isRolling, setIsRolling] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false);

    const rollDice = () => {
        setIsRolling(true);

        // Simulate rolling animation
        setTimeout(() => {
            const rolls = [];
            let total = 0;

            for (let i = 0; i < numDice; i++) {
                const roll = Math.floor(Math.random() * numSides) + 1;
                rolls.push(roll);
                total += roll;
            }

            setResult({ rolls, total });
            setIsRolling(false);
        }, 300);
    };

    return (
        <div className={`dice-roller ${isExpanded ? "expanded" : "collapsed"}`}>
            <div className="dice-roller-header" onClick={() => setIsExpanded(!isExpanded)}>
                <span className="dice-icon">🎲</span>
                {!isExpanded && result && <span className="quick-result">{result.total}</span>}
            </div>

            {isExpanded && (
                <div className="dice-roller-content">
                    <h3 className="dice-roller-title">Dice Roller</h3>

                    <div className="dice-inputs">
                        <div className="dice-input-group">
                            <label htmlFor="numDice" className="dice-label">
                                Dice
                            </label>
                            <input
                                type="number"
                                id="numDice"
                                min="1"
                                max="20"
                                value={numDice}
                                onChange={(e) => setNumDice(Math.max(1, parseInt(e.target.value) || 1))}
                                className="dice-input"
                            />
                        </div>

                        <span className="dice-separator">d</span>

                        <div className="dice-input-group">
                            <label htmlFor="numSides" className="dice-label">
                                Sides
                            </label>
                            <input
                                type="number"
                                id="numSides"
                                min="2"
                                max="100"
                                value={numSides}
                                onChange={(e) => setNumSides(Math.max(2, parseInt(e.target.value) || 2))}
                                className="dice-input"
                            />
                        </div>
                    </div>

                    <div className="dice-quick-buttons">
                        {[4, 6, 8, 10, 12, 20].map((sides) => (
                            <button key={sides} onClick={() => setNumSides(sides)} className={`quick-button ${numSides === sides ? "active" : ""}`}>
                                d{sides}
                            </button>
                        ))}
                    </div>

                    <button onClick={rollDice} disabled={isRolling} className="roll-button">
                        {isRolling ? "Rolling..." : `Roll ${numDice}d${numSides}`}
                    </button>

                    {result && (
                        <div className="dice-result">
                            <div className="result-total">{result.total}</div>
                            {result.rolls.length > 1 && <div className="result-breakdown">{result.rolls.join(" + ")}</div>}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default DiceRoller;
