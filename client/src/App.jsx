import { useState } from 'react'
import '@xyflow/react/dist/style.css'
import GraphVisualizer from './components/GraphVisualizer'
import DetailsSidebar from './components/DetailsSidebar'

function App() {
  const [selectedNode, setSelectedNode] = useState(null)

  return (
    <div className="h-screen w-screen bg-slate-900 flex flex-col overflow-hidden">
      <header className="px-6 py-4 border-b border-slate-700/50 shrink-0">
        <h1 className="text-xl font-semibold text-white tracking-tight">
          Mini-GraphRAG Visualizer
        </h1>
        <p className="text-sm text-slate-400">
          Knowledge Graph + RAG for Code Repositories
        </p>
      </header>
      <main className="flex-1 relative">
        <GraphVisualizer onNodeClick={setSelectedNode} />
        <DetailsSidebar node={selectedNode} onClose={() => setSelectedNode(null)} />
      </main>
    </div>
  )
}

export default App
