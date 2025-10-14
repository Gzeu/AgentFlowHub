"use client"

import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Bot, Brain, MessageSquare, Database, Search, PenTool } from 'lucide-react'
import { cn } from '@/lib/utils'

const agentIcons = {
  'conversational': MessageSquare,
  'task-executor': Bot,
  'data-processor': Database,
  'content-generator': PenTool,
  'researcher': Search,
  'coordinator': Brain,
  'custom': Bot,
}

export function AgentNode({ data, selected }: NodeProps) {
  const agentType = data.agent?.type || 'custom'
  const IconComponent = agentIcons[agentType as keyof typeof agentIcons] || Bot
  const model = data.agent?.model?.model || data.config?.model || 'Not configured'
  
  return (
    <Card className={cn(
      "min-w-[200px] border-blue-200 bg-blue-50/50 transition-all duration-200",
      selected && "ring-2 ring-blue-500 ring-offset-2",
      data.status === 'running' && "animate-pulse border-blue-400"
    )}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-blue-500 border-2 border-white"
      />
      
      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 bg-blue-100 rounded-md">
            <IconComponent className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex-1">
            <div className="font-medium text-sm text-blue-900">
              {data.label}
            </div>
            <div className="text-xs text-blue-600">
              {model.replace('gpt-', 'GPT-').replace('claude-', 'Claude ')}
            </div>
          </div>
        </div>
        
        {data.description && (
          <p className="text-xs text-blue-700/80 mb-2 line-clamp-2">
            {data.description}
          </p>
        )}
        
        <div className="flex items-center justify-between">
          <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800">
            {agentType.replace('-', ' ')}
          </Badge>
          
          {data.config?.temperature && (
            <span className="text-xs text-blue-600">
              T: {data.config.temperature}
            </span>
          )}
        </div>
        
        {data.lastExecution && (
          <div className="text-xs text-blue-600/60 mt-2">
            {data.lastExecution.status === 'success' ? '✅' : '❌'} 
            {data.lastExecution.duration}ms
          </div>
        )}
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-blue-500 border-2 border-white"
      />
    </Card>
  )
}