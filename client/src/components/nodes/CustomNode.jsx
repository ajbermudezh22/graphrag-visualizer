import { Handle, Position } from '@xyflow/react'
import { FileCode, Box, Braces, Lightbulb } from 'lucide-react'

const TYPE_CONFIG = {
  File: { color: '#06b6d4', icon: FileCode, bg: 'rgba(6,182,212,0.1)' },
  Class: { color: '#8b5cf6', icon: Box, bg: 'rgba(139,92,246,0.1)' },
  Function: { color: '#10b981', icon: Braces, bg: 'rgba(16,185,129,0.1)' },
  Concept: { color: '#f43f5e', icon: Lightbulb, bg: 'rgba(244,63,94,0.1)' },
}

export default function CustomNode({ data }) {
  const config = TYPE_CONFIG[data.type] || TYPE_CONFIG.File
  const Icon = config.icon

  return (
    <>
      <Handle type="target" position={Position.Top} className="!bg-slate-500 !border-slate-600 !w-2 !h-2" />
      <div
        className="bg-slate-800 border border-slate-600/50 rounded-lg px-3 py-2 min-w-[140px] flex items-center gap-2 cursor-pointer"
        style={{
          borderLeftWidth: 3,
          borderLeftColor: config.color,
          boxShadow: `0 0 12px ${config.color}33`,
        }}
      >
        <div
          className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
          style={{ backgroundColor: config.bg }}
        >
          <Icon size={15} color={config.color} />
        </div>
        <div className="flex flex-col items-start">
          <span className="text-sm font-medium text-slate-100 leading-tight">{data.label}</span>
          <span
            className="text-[10px] font-medium uppercase tracking-wider mt-0.5"
            style={{ color: config.color }}
          >
            {data.type}
          </span>
        </div>
      </div>
      <Handle type="source" position={Position.Bottom} className="!bg-slate-500 !border-slate-600 !w-2 !h-2" />
    </>
  )
}
