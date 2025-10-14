"use client"

import React from 'react'
import { Handle, Position, NodeProps } from 'reactflow'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { GitBranch, CheckCircle, XCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

export function ConditionNode({ data, selected }: NodeProps) {
  const operator = data.config?.operator || 'equals'
  const field = data.config?.field || 'value'
  const value = data.config?.value || ''
  
  const getConditionSummary = () => {
    if (!field || !operator) return 'Configure condition'
    
    const operatorLabels = {
      'equals': '=',
      'not_equals': '≠',
      'contains': 'contains',
      'greater_than': '>',
      'less_than': '<',
      'is_empty': 'is empty',
      'is_not_empty': 'is not empty'
    }
    
    const operatorLabel = operatorLabels[operator as keyof typeof operatorLabels] || operator
    
    if (['is_empty', 'is_not_empty'].includes(operator)) {
      return `${field} ${operatorLabel}`
    }
    
    return `${field} ${operatorLabel} ${value}`
  }
  
  return (
    <Card className={cn(
      "min-w-[220px] border-orange-200 bg-orange-50/50 transition-all duration-200",
      selected && "ring-2 ring-orange-500 ring-offset-2"
    )}>
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-orange-500 border-2 border-white"
      />
      
      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="p-1.5 bg-orange-100 rounded-md">
            <GitBranch className="w-4 h-4 text-orange-600" />
          </div>
          <div className="flex-1">
            <div className="font-medium text-sm text-orange-900">
              {data.label}
            </div>
            <div className="text-xs text-orange-600">
              Conditional logic
            </div>
          </div>
        </div>
        
        <div className="bg-orange-100/50 rounded-md p-2 mb-2">
          <code className="text-xs text-orange-800 font-mono">
            {getConditionSummary()}
          </code>
        </div>
        
        {data.description && (
          <p className="text-xs text-orange-700/80 mb-2 line-clamp-2">
            {data.description}
          </p>
        )}
        
        <div className="flex justify-between text-xs">
          <Badge variant="secondary" className="bg-orange-100 text-orange-800">
            Decision
          </Badge>
          
          {data.lastExecution && (
            <span className="text-orange-600/60">
              {data.lastExecution.status === 'success' ? '✅ True' : '❌ False'}
            </span>
          )}
        </div>
      </div>
      
      {/* True/False handles */}
      <Handle
        type="source"
        position={Position.Bottom}
        id="true"
        className="w-3 h-3 !bg-green-500 border-2 border-white"
        style={{ left: '25%' }}
      />
      <Handle
        type="source"
        position={Position.Bottom}
        id="false"
        className="w-3 h-3 !bg-red-500 border-2 border-white"
        style={{ left: '75%' }}
      />
    </Card>
  )
}