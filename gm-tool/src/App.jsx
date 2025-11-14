import { useState } from "react";
import "./App.css";
import DualRangeSlider from "./components/DualRangeSlider";
import CombatRules from "./components/CombatRules";
import LootGenerator from "./components/LootGenerator";
import DiceRoller from "./components/DiceRoller";

function App() {
    const [activeTab, setActiveTab] = useState("encounter");
    const [formData, setFormData] = useState({
        landmarkType: "",
        terrainType: "",
        crMin: 0,
        crMax: 30,
        campaignDescription: "",
    });

    const [encounter, setEncounter] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Placeholder data - user will update these later
    const landmarkTypes = [
        "Wreckage",
        "Ruins",
        "Temple/Manor",
        "Outpost",
        "Arcane Distortion",
        "Natural Formation",
        "Mine/Quarry",
        "Infrastructure",
        "Fortress",
    ];

    const terrainTypes = ["Forest", "Mountains", "Wasteland", "Coastal", "Plains", "Tundra", "Floating Islands", "Underground"];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleCRRangeChange = (range) => {
        setFormData((prev) => ({
            ...prev,
            crMin: range.min,
            crMax: range.max,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/generate-encounter", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    landmarkType: formData.landmarkType,
                    terrainType: formData.terrainType,
                    crRange: {
                        min: formData.crMin,
                        max: formData.crMax,
                    },
                    campaignDescription: formData.campaignDescription,
                }),
            });

            if (!response.ok) {
                throw new Error("Failed to generate encounter");
            }

            const data = await response.json();
            setEncounter(data.encounter);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const renderEncounterTab = () => (
        <div className="tab-content">
            <div className="form-card">
                <form onSubmit={handleSubmit} className="encounter-form">
                    <div className="form-grid">
                        <div className="form-group">
                            <label htmlFor="landmarkType" className="form-label">
                                <span className="label-icon">🏰</span>
                                Landmark Type
                            </label>
                            <select
                                id="landmarkType"
                                name="landmarkType"
                                value={formData.landmarkType}
                                onChange={handleInputChange}
                                required
                                className="form-select"
                            >
                                <option value="">Select a landmark...</option>
                                {landmarkTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="terrainType" className="form-label">
                                <span className="label-icon">🌍</span>
                                Terrain Type
                            </label>
                            <select
                                id="terrainType"
                                name="terrainType"
                                value={formData.terrainType}
                                onChange={handleInputChange}
                                required
                                className="form-select"
                            >
                                <option value="">Select terrain...</option>
                                {terrainTypes.map((type) => (
                                    <option key={type} value={type}>
                                        {type}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="form-group slider-group">
                        <label className="form-label">
                            <span className="label-icon">⚔️</span>
                            Challenge Rating
                        </label>
                        <div className="cr-display">
                            <span className="cr-value">CR {formData.crMin}</span>
                            <span className="cr-separator">—</span>
                            <span className="cr-value">CR {formData.crMax}</span>
                        </div>
                        <DualRangeSlider min={0} max={30} value={{ min: formData.crMin, max: formData.crMax }} onChange={handleCRRangeChange} />
                    </div>

                    <div className="form-group">
                        <label htmlFor="campaignDescription" className="form-label">
                            <span className="label-icon">📜</span>
                            Campaign Description
                        </label>
                        <textarea
                            id="campaignDescription"
                            name="campaignDescription"
                            value={formData.campaignDescription}
                            onChange={handleInputChange}
                            rows="5"
                            required
                            placeholder="Describe your campaign setting, party composition, themes, or any specific elements you'd like to see in the encounter..."
                            className="form-textarea"
                        />
                    </div>

                    <button type="submit" disabled={loading} className="submit-button">
                        {loading ? (
                            <>
                                <span className="spinner"></span>
                                Conjuring Encounter...
                            </>
                        ) : (
                            <>
                                <span className="button-icon">✨</span>
                                Generate Encounter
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

            {encounter && (
                <div className="encounter-card">
                    <div className="encounter-header">
                        <h2 className="encounter-title">Your Epic Encounter</h2>
                        <div className="encounter-badge">AI Generated</div>
                    </div>
                    <div className="encounter-content">
                        <div className="encounter-text">{encounter}</div>
                    </div>
                </div>
            )}
        </div>
    );

    return (
        <div className="app-container">
            {/* Animated background */}
            <div className="background-overlay"></div>
            <div className="stars"></div>
            <div className="stars2"></div>
            <div className="stars3"></div>

            <div className="content-wrapper">
                <div className="header-section">
                    <div className="title-container">
                        <h1 className="main-title">D&D Encounter Builder</h1>
                    </div>
                    <p className="subtitle">Craft epic adventures with AI-powered tools</p>
                </div>

                {/* Tab Navigation */}
                <div className="tab-navigation">
                    <button
                        className={`tab-button ${activeTab === "encounter" ? "active" : ""}`}
                        onClick={() => setActiveTab("encounter")}
                    >
                        <span className="tab-icon">⚔️</span>
                        Encounter Generation
                    </button>
                    <button
                        className={`tab-button ${activeTab === "combat" ? "active" : ""}`}
                        onClick={() => setActiveTab("combat")}
                    >
                        <span className="tab-icon">📖</span>
                        Combat Rules
                    </button>
                    <button
                        className={`tab-button ${activeTab === "loot" ? "active" : ""}`}
                        onClick={() => setActiveTab("loot")}
                    >
                        <span className="tab-icon">💎</span>
                        Loot Generation
                    </button>
                </div>

                {/* Tab Content */}
                {activeTab === "encounter" && renderEncounterTab()}
                {activeTab === "combat" && <CombatRules />}
                {activeTab === "loot" && <LootGenerator />}
            </div>

            {/* Fixed Dice Roller Overlay */}
            <DiceRoller />
        </div>
    );
}

export default App;
