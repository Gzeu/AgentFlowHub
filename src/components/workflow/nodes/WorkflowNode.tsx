"use client"

import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Workflow, AlertCircle, CheckCircle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

export function WorkflowNode({ data, selected }: NodeProps) {
  const getStatusIcon = () => {
    switch (data.status) {
      case 'completed':
        return <CheckCircle className="w-3 h-3 text-green-500" />
      case 'running':
        return <Clock className="w-3 h-3 text-blue-500 animate-spin" />
      case 'error':
        return <AlertCircle className="w-3 h-3 text-red-500" />
      default:
        return <Workflow className="w-3 h-3 text-muted-foreground" />
    }
  }

  return (
    <Card className={cn(
      "min-w-[180px] transition-all duration-200",
      selected && "ring-2 ring-primary ring-offset-2",
      data.status === 'running' && "animate-pulse"
    )}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-gray-400 border-2 border-white"
      />
      
      <div className="p-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className="font-medium text-sm">{data.label}</span>
          </div>
          
          {data.status && (
            <Badge 
              variant={data.status === 'completed' ? 'success' : 
                      data.status === 'error' ? 'destructive' : 
                      data.status === 'running' ? 'info' : 'secondary'}
              className="text-xs"
            >
              {data.status}
            </Badge>
          )}
        </div>
        
        {data.description && (
          <p className="text-xs text-muted-foreground mb-2 line-clamp-2">
            {data.description}
          </p>
        )}
        
        {data.lastExecution && (
          <div className="text-xs text-muted-foreground">
            Last run: {new Date(data.lastExecution.timestamp).toLocaleTimeString()}
          </div>
        )}
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-gray-400 border-2 border-white"
      />
    </Card>
  )
}