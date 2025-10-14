"use client"

import React, { useState } from 'react'
import { Node } from 'reactflow'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { X, Trash2, Play, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NodePanelProps {
  node: Node
  onUpdate: (updates: Partial<Node>) => void
  onDelete: () => void
  onClose: () => void
  className?: string
}

export function NodePanel({ 
  node, 
  onUpdate, 
  onDelete, 
  onClose, 
  className 
}: NodePanelProps) {
  const [localData, setLocalData] = useState(node.data)

  const handleUpdate = (field: string, value: any) => {
    const updatedData = { ...localData, [field]: value }
    setLocalData(updatedData)
    onUpdate({ data: updatedData })
  }

  const handleConfigUpdate = (configField: string, value: any) => {
    const updatedConfig = { ...localData.config, [configField]: value }
    handleUpdate('config', updatedConfig)
  }

  return (
    <Card className={cn("border-l-0 rounded-l-none shadow-lg", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <CardTitle className="text-lg flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Node Configuration
            </CardTitle>
            <Badge variant="secondary">{node.type}</Badge>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-6 w-6"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Basic Properties */}
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="node-name">Name</Label>
            <Input
              id="node-name"
              value={localData.label || ''}
              onChange={(e) => handleUpdate('label', e.target.value)}
              placeholder="Enter node name..."
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="node-description">Description</Label>
            <Input
              id="node-description"
              value={localData.description || ''}
              onChange={(e) => handleUpdate('description', e.target.value)}
              placeholder="Enter description..."
            />
          </div>
        </div>

        {/* Node-specific Configuration */}
        {renderNodeSpecificConfig(node.type, localData, handleConfigUpdate)}

        {/* Actions */}
        <div className="space-y-2 pt-4 border-t">
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            onClick={() => {/* TODO: Test node */}}
          >
            <Play className="w-4 h-4 mr-2" />
            Test Node
          </Button>
          
          <Button
            variant="destructive"
            size="sm"
            className="w-full justify-start"
            onClick={() => {
              if (confirm('Are you sure you want to delete this node?')) {
                onDelete()
              }
            }}
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Delete Node
          </Button>
        </div>

        {/* Debug Info */}
        <div className="text-xs text-muted-foreground space-y-1 pt-4 border-t">
          <div>ID: {node.id}</div>
          <div>Position: ({Math.round(node.position.x)}, {Math.round(node.position.y)})</div>
        </div>
      </CardContent>
    </Card>
  )
}

// Node-specific configuration components
function renderNodeSpecificConfig(
  nodeType: string,
  data: any,
  onUpdate: (field: string, value: any) => void
) {
  switch (nodeType) {
    case 'ai-agent':
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="agent-model">AI Model</Label>
            <select
              id="agent-model"
              className="w-full p-2 border border-input rounded-md bg-background"
              value={data.config?.model || 'gpt-4-turbo-preview'}
              onChange={(e) => onUpdate('model', e.target.value)}
            >
              <option value="gpt-4-turbo-preview">GPT-4 Turbo</option>
              <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
              <option value="claude-3-sonnet-20240229">Claude 3 Sonnet</option>
              <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="agent-temperature">Temperature: {data.config?.temperature || 0.7}</Label>
            <input
              id="agent-temperature"
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={data.config?.temperature || 0.7}
              onChange={(e) => onUpdate('temperature', parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="agent-prompt">System Prompt</Label>
            <textarea
              id="agent-prompt"
              rows={4}
              className="w-full p-2 border border-input rounded-md bg-background resize-none"
              value={data.config?.systemPrompt || ''}
              onChange={(e) => onUpdate('systemPrompt', e.target.value)}
              placeholder="Enter system prompt for the AI agent..."
            />
          </div>
        </div>
      )
    
    case 'api-call':
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="api-url">API URL</Label>
            <Input
              id="api-url"
              value={data.config?.url || ''}
              onChange={(e) => onUpdate('url', e.target.value)}
              placeholder="https://api.example.com/endpoint"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="api-method">HTTP Method</Label>
            <select
              id="api-method"
              className="w-full p-2 border border-input rounded-md bg-background"
              value={data.config?.method || 'GET'}
              onChange={(e) => onUpdate('method', e.target.value)}
            >
              <option value="GET">GET</option>
              <option value="POST">POST</option>
              <option value="PUT">PUT</option>
              <option value="PATCH">PATCH</option>
              <option value="DELETE">DELETE</option>
            </select>
          </div>
        </div>
      )
    
    case 'conditional':
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="condition-field">Field to Check</Label>
            <Input
              id="condition-field"
              value={data.config?.field || ''}
              onChange={(e) => onUpdate('field', e.target.value)}
              placeholder="e.g., response.status"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="condition-operator">Operator</Label>
            <select
              id="condition-operator"
              className="w-full p-2 border border-input rounded-md bg-background"
              value={data.config?.operator || 'equals'}
              onChange={(e) => onUpdate('operator', e.target.value)}
            >
              <option value="equals">Equals</option>
              <option value="not_equals">Not Equals</option>
              <option value="contains">Contains</option>
              <option value="greater_than">Greater Than</option>
              <option value="less_than">Less Than</option>
              <option value="is_empty">Is Empty</option>
              <option value="is_not_empty">Is Not Empty</option>
            </select>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="condition-value">Value</Label>
            <Input
              id="condition-value"
              value={data.config?.value || ''}
              onChange={(e) => onUpdate('value', e.target.value)}
              placeholder="Value to compare against"
            />
          </div>
        </div>
      )
    
    case 'delay':
      return (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="delay-duration">Delay Duration</Label>
            <div className="flex gap-2">
              <Input
                id="delay-duration"
                type="number"
                value={data.config?.delay || 1000}
                onChange={(e) => onUpdate('delay', parseInt(e.target.value))}
                className="flex-1"
              />
              <select
                className="px-3 py-2 border border-input rounded-md bg-background"
                value={data.config?.unit || 'ms'}
                onChange={(e) => {
                  const multiplier = e.target.value === 'ms' ? 1 : 
                                   e.target.value === 's' ? 1000 : 
                                   e.target.value === 'm' ? 60000 : 3600000
                  onUpdate('unit', e.target.value)
                  onUpdate('delay', (data.config?.delay || 1) * multiplier)
                }}
              >
                <option value="ms">ms</option>
                <option value="s">seconds</option>
                <option value="m">minutes</option>
                <option value="h">hours</option>
              </select>
            </div>
          </div>
        </div>
      )
    
    default:
      return (
        <div className="text-sm text-muted-foreground">
          No specific configuration available for this node type.
        </div>
      )
  }
}