# Mini-GraphRAG Visualizer

An interactive web-based visualization of a Knowledge Graph built from a code repository — a core concept from my Master's Thesis on combining Knowledge Graphs with Retrieval-Augmented Generation (GraphRAG) for source code understanding.

The app renders a graph of **Files**, **Classes**, **Functions**, and **Concepts** extracted from a Python ML codebase, showing how they relate through edges like `CONTAINS`, `IMPORTS`, `CALLS`, `EXTENDS`, `EXTRACTED_FROM`, and `RELATES_TO`.

![Demo](Kapture%202026-03-13%20at%2014.56.33.gif)

## Features

- **Hierarchical auto-layout** powered by dagre — Files flow down into Classes, Functions, and Concepts
- **Color-coded node types** with custom icons (cyan for Files, violet for Classes, emerald for Functions, rose for Concepts)
- **Animated smooth-step edges** with labeled relationships
- **Interactive sidebar** — click any node to inspect its full metadata
- **MiniMap and controls** for navigating large graphs
- **Dark theme** throughout

## Tech Stack

| Layer    | Tech                                      |
|----------|-------------------------------------------|
| Backend  | Node.js, Express                          |
| Frontend | React (Vite), React Flow, Tailwind CSS v4 |
| Layout   | dagre                                     |
| Icons    | lucide-react                              |

## Getting Started

### Prerequisites

- Node.js 18+

### Installation

```bash
# Clone the repo
git clone https://github.com/ajbermudezh22/graphrag-visualizer.git
cd graphrag-visualizer

# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Running

Start both the backend and frontend in separate terminals:

```bash
# Terminal 1 — API server (port 3001)
cd server
npm start

# Terminal 2 — Frontend dev server (port 5173)
cd client
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Project Structure

```
graphrag-visualizer/
├── server/
│   ├── index.js              # Express API server
│   └── data/
│       └── mockGraph.js      # 13 nodes, 16 edges (Python ML codebase theme)
└── client/
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── App.jsx
        ├── components/
        │   ├── GraphVisualizer.jsx
        │   ├── DetailsSidebar.jsx
        │   └── nodes/
        │       └── CustomNode.jsx
        └── utils/
            └── layoutUtils.js
```

## License

MIT
