"use client"

import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Zap, Webhook, Calendar, MousePointer, Globe } from 'lucide-react'
import { cn } from '@/lib/utils'

const triggerIcons = {
  'manual': MousePointer,
  'webhook': Webhook,
  'schedule': Calendar,
  'api': Globe,
  'event': Zap,
}

export function TriggerNode({ data, selected }: NodeProps) {
  const triggerType = data.config?.triggerType || 'manual'
  const IconComponent = triggerIcons[triggerType as keyof typeof triggerIcons] || Zap
  
  return (
    <Card className={cn(
      "min-w-[180px] border-green-200 bg-green-50/50 transition-all duration-200",
      selected && "ring-2 ring-green-500 ring-offset-2"
    )}>
      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 bg-green-100 rounded-md">
            <IconComponent className="w-4 h-4 text-green-600" />
          </div>
          <div className="flex-1">
            <div className="font-medium text-sm text-green-900">
              {data.label}
            </div>
            <div className="text-xs text-green-600 capitalize">
              {triggerType.replace('-', ' ')} trigger
            </div>
          </div>
        </div>
        
        {data.description && (
          <p className="text-xs text-green-700/80 mb-2 line-clamp-2">
            {data.description}
          </p>
        )}
        
        <Badge variant="secondary" className="text-xs bg-green-100 text-green-800">
          Entry Point
        </Badge>
        
        {data.config?.schedule && (
          <div className="text-xs text-green-600/60 mt-2">
            📅 {data.config.schedule}
          </div>
        )}
      </div>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-green-500 border-2 border-white"
      />
    </Card>
  )
}