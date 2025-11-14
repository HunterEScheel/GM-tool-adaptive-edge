# D&D Encounter Builder

A React application that generates custom D&D encounters using Grok AI. Users can select landmark types, terrain types, challenge rating ranges, and provide campaign descriptions to get tailored encounter suggestions.

## Features

- **Intuitive Form Interface**: Select from predefined landmark and terrain types
- **Challenge Rating Range**: Specify min/max CR for appropriate difficulty
- **Campaign Context**: Provide custom campaign descriptions for personalized encounters
- **AI-Powered Generation**: Leverages Grok AI to create detailed, ready-to-use encounters
- **Beautiful UI**: Modern, responsive design with Tailwind CSS

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Grok API key from [x.ai](https://console.x.ai/)

### Installation

1. Navigate to the project directory:
```bash
cd encounter-builder
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the root directory:
```bash
cp .env.example .env
```

4. Add your Grok API key to the `.env` file:
```
GROK_API_KEY=your_actual_api_key_here
```

### Running the Application

You'll need to run both the frontend and backend:

1. **Terminal 1 - Start the backend server:**
```bash
npm run server
```
This starts the Express server on `http://localhost:3001`

2. **Terminal 2 - Start the frontend dev server:**
```bash
npm run dev
```
This starts the Vite dev server (usually on `http://localhost:5173`)

3. Open your browser and navigate to the URL shown in Terminal 2 (typically `http://localhost:5173`)

## Customization

### Updating Landmark/Terrain Types

Edit the `landmarkTypes` and `terrainTypes` arrays in `src/App.jsx` (lines 18-27 and 29-38):

```javascript
const landmarkTypes = [
  'Your Custom Type',
  'Another Type',
  // ... add more
]

const terrainTypes = [
  'Your Custom Terrain',
  'Another Terrain',
  // ... add more
]
```

## Project Structure

```
encounter-builder/
├── src/
│   ├── App.jsx          # Main application component
│   ├── App.css          # Component styles
│   ├── index.css        # Global styles (Tailwind)
│   └── main.jsx         # Entry point
├── server.js            # Express server for Grok API
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind CSS configuration
├── .env.example         # Environment variables template
└── package.json         # Dependencies and scripts
```

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Express** - Backend server
- **Grok AI** - Encounter generation
- **dotenv** - Environment variable management

## API Integration

The app uses the Grok AI API (https://api.x.ai/v1/chat/completions) to generate encounters. The backend server (`server.js`) handles API calls to keep your API key secure.

## Building for Production

```bash
npm run build
```

This creates an optimized production build in the `dist` directory.

## License

MIT
