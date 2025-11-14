import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Agent, Runner, withTrace } from "@openai/agents";

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Initialize OpenAI Agent for encounter generation
const encounterAgent = new Agent({
    name: "EncounterAgent",
    instructions: `You are an expert Dungeon Master's Assistant for a custom RPG system that's a cross between traditional High Fantasy and Mad Max. Create brief outlines of encounters with ample room to fill in the blanks. The user will prompt you with a list of different factions of the land that may serve as inspiration for the encounter, but don't necessarily need to.

the player will also provide a Landmark, terrain, and party level range. in your response, you should provide :
1. A 25 (or less) word description of the scenario, without using proper nouns.
2. The names and numbers of creatures/NPCs/effects encountered
3. Potential incentives to engage the encounter
4. The recommended party level for the encounter

Do not provide anything else`,
    model: "gpt-4o",
    modelSettings: {
        temperature: 1,
        topP: 1,
        maxTokens: 2048,
        store: true,
    },
});

app.post("/api/generate-encounter", async (req, res) => {
    try {
        const { landmarkType, terrainType, crRange, campaignDescription } = req.body;

        const prompt = `Generate an encounter with the following parameters:
- Landmark: ${landmarkType}
- Terrain: ${terrainType}
- Party level: ${crRange.min} - ${crRange.max}
- Campaign Context/Factions: ${campaignDescription}`;

        const encounter = await withTrace("Get-encounter", async () => {
            const conversationHistory = [
                {
                    role: "user",
                    content: [
                        {
                            type: "input_text",
                            text: prompt,
                        },
                    ],
                },
            ];

            const runner = new Runner({
                traceMetadata: {
                    __trace_source__: "encounter-builder",
                    workflow_id: "encounter_generation",
                },
            });

            const agentResult = await runner.run(encounterAgent, conversationHistory);

            if (!agentResult.finalOutput) {
                throw new Error("Agent result is undefined");
            }

            return agentResult.finalOutput;
        });

        res.json({ encounter });
    } catch (error) {
        console.error("Error generating encounter:", error);
        res.status(500).json({
            error: "Failed to generate encounter",
            message: error.message,
        });
    }
});

app.post("/api/combat-rules", async (req, res) => {
    try {
        const { query } = req.body;

        const adaptiveEdgeSystem = `# Adaptive Edge Combat System

## Weapons
Each weapon has an Attribute (POW or AGI) and a combination of Heft and Type.
Attack roll = d20 + attribute + Heft-Type skill

## Defense Mechanics

### Dodge/Evasion (Passive Defense)
Evasion = 10 + Agility + Dodge skill
Note: Armor doesn't increase evasion but may reduce it

### Parry (Active Defense)
Uses an action. Must be declared before knowing the attack result.
Reduces attack roll by 1d4 + Parry skill

### Armor
- Damage Reduction: How much damage is prevented
- Evasion Reduction: Penalty to evasion
- Optional: Damage Threshold and Durability for armor degradation

## Action Economy

### On Your Turn (4 Action Points)
- Attack
- Move
- Cast spells (2 actions)
- Cast Cantrips (1 action)
- Parry
- Ready an attack with trigger
- Other abilities

### Outside Your Turn (Up to 1 action)
- Parry
- Reaction Spells
- Movement
- Opportunity attacks
- Other defensive/utility responses
- Readied attacks (if prepared on your turn)

## Priority of Actions
When simultaneous actions occur:
1. Current player's turn (first priority)
2. Allied characters (initiative order)
3. Enemy characters (initiative order)
4. Non-combatants/neutrals (initiative order)`;

        const prompt = `Based on the Adaptive Edge combat system provided below, answer this question: ${query}

${adaptiveEdgeSystem}

Provide a clear, concise answer with examples if relevant.`;

        const grokResponse = await fetch("https://api.x.ai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.GROK_API_KEY}`,
            },
            body: JSON.stringify({
                messages: [
                    {
                        role: "system",
                        content:
                            "You are an expert game master for the Adaptive Edge combat system. Provide clear, accurate answers to rules questions with examples when helpful.",
                    },
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                model: "grok-3",
                stream: false,
                temperature: 0.5,
            }),
        });

        if (!grokResponse.ok) {
            const errorText = await grokResponse.text();
            console.error("Grok API Error:", errorText);
            throw new Error(`Grok API returned ${grokResponse.status}: ${errorText}`);
        }

        const data = await grokResponse.json();
        const result = data.choices[0].message.content;

        res.json({ result });
    } catch (error) {
        console.error("Error looking up combat rule:", error);
        res.status(500).json({
            error: "Failed to lookup combat rule",
            message: error.message,
        });
    }
});

app.post("/api/generate-loot", async (req, res) => {
    try {
        const { rarity, lootType, partyLevel, campaignSystem } = req.body;

        const prompt = `Generate a ${rarity} ${lootType} appropriate for a party of level ${partyLevel} characters.

Campaign System Details:
${campaignSystem}

Please provide mechanics only (no flavor).:
1. The item's name
2. Its mechanical properties and abilities (stats, bonuses, special effects)
3. Any requirements or limitations for using it (there is no proficiency in this system)

Make it creative, balanced for the party level, and fitting the rarity tier.`;

        const grokResponse = await fetch("https://api.x.ai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.GROK_API_KEY}`,
            },
            body: JSON.stringify({
                messages: [
                    {
                        role: "system",
                        content:
                            "You are an expert game designer and loot creator. Generate creative, balanced magical items that fit the campaign's unique systems and power level.",
                    },
                    {
                        role: "user",
                        content: prompt,
                    },
                ],
                model: "grok-3",
                stream: false,
                temperature: 0.9,
            }),
        });

        if (!grokResponse.ok) {
            const errorText = await grokResponse.text();
            console.error("Grok API Error:", errorText);
            throw new Error(`Grok API returned ${grokResponse.status}: ${errorText}`);
        }

        const data = await grokResponse.json();
        const loot = data.choices[0].message.content;

        res.json({ loot });
    } catch (error) {
        console.error("Error generating loot:", error);
        res.status(500).json({
            error: "Failed to generate loot",
            message: error.message,
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
