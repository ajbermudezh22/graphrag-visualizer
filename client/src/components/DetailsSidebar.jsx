import { X, FileCode, Box, Braces, Lightbulb } from 'lucide-react'

const TYPE_CONFIG = {
  File: { color: '#06b6d4', icon: FileCode },
  Class: { color: '#8b5cf6', icon: Box },
  Function: { color: '#10b981', icon: Braces },
  Concept: { color: '#f43f5e', icon: Lightbulb },
}

function formatValue(value) {
  if (Array.isArray(value)) return value.join(', ')
  if (typeof value === 'object') return JSON.stringify(value, null, 2)
  return String(value)
}

export default function DetailsSidebar({ node, onClose }) {
  const open = node !== null
  const config = node ? TYPE_CONFIG[node.type] || TYPE_CONFIG.File : TYPE_CONFIG.File
  const Icon = config.icon

  return (
    <div
      className={`absolute top-0 right-0 h-full w-80 bg-slate-800/95 backdrop-blur-sm border-l border-slate-700/50 shadow-2xl transition-transform duration-300 ease-in-out z-50 ${
        open ? 'translate-x-0' : 'translate-x-full'
      }`}
    >
      {node && (
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700/50">
            <span className="text-sm font-medium text-slate-300">Node Details</span>
            <button
              onClick={onClose}
              className="p-1 rounded-md text-slate-400 hover:text-slate-200 hover:bg-slate-700 transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-4 flex-1 overflow-y-auto">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${config.color}1a` }}
              >
                <Icon size={20} color={config.color} />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white leading-tight">{node.label}</h2>
                <span
                  className="text-xs font-semibold uppercase tracking-wider"
                  style={{ color: config.color }}
                >
                  {node.type}
                </span>
              </div>
            </div>

            <div className="h-px bg-slate-700/50 mb-4" />

            {node.metadata && (
              <div className="space-y-3">
                {Object.entries(node.metadata).map(([key, value]) => (
                  <div key={key}>
                    <dt className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1">
                      {key}
                    </dt>
                    <dd className="text-sm text-slate-200 leading-relaxed">
                      {formatValue(value)}
                    </dd>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="px-4 py-3 border-t border-slate-700/50">
            <button
              onClick={onClose}
              className="w-full text-sm text-slate-400 hover:text-slate-200 py-1.5 rounded-md hover:bg-slate-700/50 transition-colors"
            >
              Clear Selection
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
