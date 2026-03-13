import { useCallback, useEffect, useState } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from '@xyflow/react'
import CustomNode from './nodes/CustomNode'
import { dagreLayout } from '../utils/layoutUtils'

const nodeTypes = { custom: CustomNode }

const TYPE_COLORS = {
  File: '#06b6d4',
  Class: '#8b5cf6',
  Function: '#10b981',
  Concept: '#f43f5e',
}

export default function GraphVisualizer({ onNodeClick }) {
  const [nodes, setNodes, onNodesChange] = useNodesState([])
  const [edges, setEdges, onEdgesChange] = useEdgesState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('http://localhost:3001/api/graph')
      .then((res) => res.json())
      .then((data) => {
        const flowNodes = data.nodes.map((n) => ({
          id: n.id,
          type: 'custom',
          position: { x: 0, y: 0 },
          data: { label: n.label, type: n.type, metadata: n.metadata },
        }))

        const flowEdges = data.edges.map((e, i) => ({
          id: `e-${i}`,
          source: e.source,
          target: e.target,
          label: e.label,
          type: 'smoothstep',
          animated: true,
          style: { stroke: '#475569', strokeWidth: 1.5, fill: 'none' },
          labelStyle: { fill: '#94a3b8', fontSize: 10, fontWeight: 500 },
          labelBgStyle: { fill: '#0f172a', fillOpacity: 1 },
          labelBgPadding: [6, 4],
          labelBgBorderRadius: 4,
        }))

        const laid = dagreLayout(flowNodes, flowEdges, { direction: 'TB' })
        setNodes(laid)
        setEdges(flowEdges)
        setLoading(false)
      })
      .catch((err) => {
        console.error('Failed to fetch graph:', err)
        setLoading(false)
      })
  }, [])

  const handleNodeClick = useCallback(
    (_event, node) => {
      onNodeClick?.(node.data)
    },
    [onNodeClick],
  )

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center text-slate-400">
        Loading graph...
      </div>
    )
  }

  return (
    <ReactFlow
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onNodeClick={handleNodeClick}
      nodeTypes={nodeTypes}
      fitView
      fitViewOptions={{ padding: 0.3 }}
      proOptions={{ hideAttribution: true }}
      defaultEdgeOptions={{ type: 'smoothstep', style: { fill: 'none' } }}
    >
      <Background color="#334155" gap={20} size={1} />
      <Controls
        className="!bg-slate-800 !border-slate-600 !rounded-lg [&>button]:!bg-slate-800 [&>button]:!border-slate-600 [&>button]:!text-slate-300 [&>button:hover]:!bg-slate-700"
      />
      <MiniMap
        nodeColor={(n) => TYPE_COLORS[n.data?.type] || '#475569'}
        maskColor="rgba(15,23,42,0.8)"
        className="!bg-slate-800 !border-slate-600 !rounded-lg"
      />
    </ReactFlow>
  )
}
