import { useState } from "react";

function LootGenerator() {
    const [formData, setFormData] = useState({
        rarity: "",
        lootType: "",
        partyLevel: 5,
        campaignSystem: "",
    });

    const [loot, setLoot] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const rarities = ["Common", "Uncommon", "Rare", "Very Rare", "Legendary"];
    const lootTypes = ["Weapon", "Armor", "Potion", "Scroll", "Wondrous Item", "Ring", "Wand", "Staff", "Rod"];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/generate-loot", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!response.ok) {
                throw new Error("Failed to generate loot");
            }

            const data = await response.json();
            setLoot(data.loot);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="tab-content">
            <div className="form-card">
                <form onSubmit={handleSubmit} className="encounter-form">
                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="rarity" className="form-label">
                                <span className="label-icon">💎</span>
                                Rarity
                            </label>
                            <select
                                id="rarity"
                                name="rarity"
                                value={formData.rarity}
                                onChange={handleInputChange}
                                required
                                className="form-select"
                            >
                                <option value="">Select rarity...</option>
                                {rarities.map((rarity) => (
                                    <option key={rarity} value={rarity}>
                                        {rarity}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="lootType" className="form-label">
                                <span className="label-icon">🎁</span>
                                Item Type
                            </label>
                            <select
                                id="lootType"
                                name="lootType"
                                value={formData.lootType}
                                onChange={handleInputChange}
                                required
                                className="form-select"
                            >
                                <option value="">Select type...</option>
                                {lootTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label htmlFor="partyLevel" className="form-label">
                            <span className="label-icon">⭐</span>
                            Party Level: {formData.partyLevel}
                        </label>
                        <input
                            type="range"
                            id="partyLevel"
                            name="partyLevel"
                            min="1"
                            max="20"
                            value={formData.partyLevel}
                            onChange={handleInputChange}
                            className="level-slider"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="campaignSystem" className="form-label">
                            <span className="label-icon">⚙️</span>
                            Campaign System Details
                        </label>
                        <textarea
                            id="campaignSystem"
                            name="campaignSystem"
                            value={formData.campaignSystem}
                            onChange={handleInputChange}
                            rows="5"
                            required
                            placeholder="Describe your campaign's loot system, any special mechanics, power scaling, or customization rules..."
                            className="form-textarea"
                        />
                    </div>

                    <button type="submit" disabled={loading} className="submit-button">
                        {loading ? (
                            <>
                                <span className="spinner"></span>
                                Forging Loot...
                            </>
                        ) : (
                            <>
                                <span className="button-icon">🎲</span>
                                Generate Loot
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

            {loot && (
                <div className="encounter-card">
                    <div className="encounter-header">
                        <h2 className="encounter-title">Generated Loot</h2>
                        <div className="encounter-badge">{formData.rarity}</div>
                    </div>
                    <div className="encounter-content">
                        <div className="encounter-text">{loot}</div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default LootGenerator;
