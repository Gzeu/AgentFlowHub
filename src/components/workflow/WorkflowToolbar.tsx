"use client"

import React from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { 
  Bot, 
  Workflow, 
  Zap, 
  Database, 
  Globe, 
  Mail, 
  Clock, 
  Save, 
  Play,
  GitBranch,
  Settings
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface WorkflowToolbarProps {
  onAddNode: (type: string) => void
  onSave?: () => void
  onExecute?: () => void
  className?: string
}

const nodeTypes = [
  { type: 'trigger', icon: Zap, label: 'Trigger', color: 'text-green-500' },
  { type: 'ai-agent', icon: Bot, label: 'AI Agent', color: 'text-blue-500' },
  { type: 'api-call', icon: Globe, label: 'API Call', color: 'text-purple-500' },
  { type: 'conditional', icon: GitBranch, label: 'Condition', color: 'text-orange-500' },
  { type: 'database', icon: Database, label: 'Database', color: 'text-cyan-500' },
  { type: 'email', icon: Mail, label: 'Email', color: 'text-red-500' },
  { type: 'delay', icon: Clock, label: 'Delay', color: 'text-gray-500' },
]

export function WorkflowToolbar({ 
  onAddNode, 
  onSave, 
  onExecute, 
  className 
}: WorkflowToolbarProps) {
  return (
    <Card className={cn("p-4 glass backdrop-blur-sm", className)}>
      <div className="space-y-4">
        {/* Actions */}
        <div className="flex flex-col space-y-2">
          <Button 
            onClick={onSave} 
            size="sm" 
            className="w-full justify-start"
          >
            <Save className="w-4 h-4 mr-2" />
            Save
          </Button>
          
          <Button 
            onClick={onExecute} 
            size="sm" 
            variant="secondary"
            className="w-full justify-start"
          >
            <Play className="w-4 h-4 mr-2" />
            Execute
          </Button>
        </div>

        {/* Separator */}
        <div className="border-t" />

        {/* Node Types */}
        <div className="space-y-1">
          <h4 className="text-sm font-medium text-muted-foreground mb-2">
            Add Nodes
          </h4>
          
          {nodeTypes.map(({ type, icon: Icon, label, color }) => (
            <Button
              key={type}
              onClick={() => onAddNode(type)}
              variant="ghost"
              size="sm"
              className="w-full justify-start hover:bg-accent"
            >
              <Icon className={cn("w-4 h-4 mr-2", color)} />
              {label}
            </Button>
          ))}
        </div>

        {/* Separator */}
        <div className="border-t" />

        {/* Settings */}
        <Button 
          variant="ghost" 
          size="sm" 
          className="w-full justify-start"
        >
          <Settings className="w-4 h-4 mr-2" />
          Settings
        </Button>
      </div>
    </Card>
  )
}