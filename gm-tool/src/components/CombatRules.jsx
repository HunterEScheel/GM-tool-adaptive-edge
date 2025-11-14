import { useState } from "react";

function CombatRules() {
    const [query, setQuery] = useState("");
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/combat-rules", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ query }),
            });

            if (!response.ok) {
                throw new Error("Failed to lookup combat rule");
            }

            const data = await response.json();
            setResult(data.result);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="tab-content">
            {/* Adaptive Edge System Reference */}
            <div className="combat-rules-reference">
                <h2 className="rules-title">Adaptive Edge Combat System</h2>

                <div className="rule-section">
                    <h3 className="rule-heading">⚔️ Weapons</h3>
                    <p className="rule-text">Each weapon has an Attribute (POW or AGI) and a combination of Heft and Type.</p>
                    <div className="rule-formula">Attack roll = d20 + attribute + Heft-Type skill</div>
                </div>

                <div className="rule-section">
                    <h3 className="rule-heading">🛡️ Defense Mechanics</h3>

                    <div className="rule-subsection">
                        <h4 className="rule-subheading">Dodge/Evasion (Passive Defense)</h4>
                        <div className="rule-formula">Evasion = 10 + Agility + Dodge skill</div>
                        <p className="rule-note">Note: Armor doesn't increase evasion but may reduce it</p>
                    </div>

                    <div className="rule-subsection">
                        <h4 className="rule-subheading">Parry (Active Defense)</h4>
                        <p className="rule-text">Uses an action. Must be declared before knowing the attack result.</p>
                        <div className="rule-formula">Reduces attack roll by 1d4 + Parry skill</div>
                    </div>

                    <div className="rule-subsection">
                        <h4 className="rule-subheading">Armor</h4>
                        <ul className="rule-list">
                            <li><strong>Damage Reduction:</strong> How much damage is prevented</li>
                            <li><strong>Evasion Reduction:</strong> Penalty to evasion</li>
                            <li><em>Optional:</em> Damage Threshold and Durability for armor degradation</li>
                        </ul>
                    </div>
                </div>

                <div className="rule-section">
                    <h3 className="rule-heading">⏱️ Action Economy</h3>

                    <div className="rule-subsection">
                        <h4 className="rule-subheading">On Your Turn (4 Action Points)</h4>
                        <ul className="rule-list">
                            <li>Attack</li>
                            <li>Move</li>
                            <li>Cast spells (2 actions)</li>
                            <li>Cast Cantrips (1 action)</li>
                            <li>Parry</li>
                            <li>Ready an attack with trigger</li>
                            <li>Other abilities</li>
                        </ul>
                    </div>

                    <div className="rule-subsection">
                        <h4 className="rule-subheading">Outside Your Turn (Up to 1 action)</h4>
                        <ul className="rule-list">
                            <li>Parry</li>
                            <li>Reaction Spells</li>
                            <li>Movement</li>
                            <li>Opportunity attacks</li>
                            <li>Other defensive/utility responses</li>
                            <li>Readied attacks (if prepared on your turn)</li>
                        </ul>
                    </div>
                </div>

                <div className="rule-section">
                    <h3 className="rule-heading">🎯 Priority of Actions</h3>
                    <p className="rule-text">When simultaneous actions occur:</p>
                    <ol className="rule-list">
                        <li>Current player's turn (first priority)</li>
                        <li>Allied characters (initiative order)</li>
                        <li>Enemy characters (initiative order)</li>
                        <li>Non-combatants/neutrals (initiative order)</li>
                    </ol>
                </div>
            </div>

            {/* AI Rule Lookup */}
            <div className="form-card" style={{ marginTop: '2rem' }}>
                <h3 className="lookup-title">🔍 AI Rule Lookup</h3>
                <p className="lookup-subtitle">Ask specific questions about the Adaptive Edge system</p>
                <form onSubmit={handleSubmit} className="encounter-form">
                    <div className="form-group">
                        <label htmlFor="query" className="form-label">
                            <span className="label-icon">📖</span>
                            What rule would you like clarification on?
                        </label>
                        <textarea
                            id="query"
                            name="query"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            rows="3"
                            required
                            placeholder="e.g., How does parry work with multiple attackers? Can I ready a spell outside my turn?"
                            className="form-textarea"
                        />
                    </div>

                    <button type="submit" disabled={loading} className="submit-button">
                        {loading ? (
                            <>
                                <span className="spinner"></span>
                                Searching Rules...
                            </>
                        ) : (
                            <>
                                <span className="button-icon">🔍</span>
                                Look Up Rule
                            </>
                        )}
                    </button>
                </form>
            </div>

            {error && (
                <div className="error-card">
                    <span className="error-icon">⚠️</span>
                    <p className="error-text">{error}</p>
                </div>
            )}

            {result && (
                <div className="encounter-card">
                    <div className="encounter-header">
                        <h2 className="encounter-title">Rule Clarification</h2>
                        <div className="encounter-badge">AI Generated</div>
                    </div>
                    <div className="encounter-content">
                        <div className="encounter-text">{result}</div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default CombatRules;
