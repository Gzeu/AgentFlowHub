"use client"

import { useState, useCallback, useEffect } from 'react'
import { useNodesState, useEdgesState, type Node, type Edge } from 'reactflow'
import { WorkflowDefinition, ExecutionResult } from '@/types/workflow'
import { generateId } from '@/lib/utils'

interface UseWorkflowOptions {
  initialWorkflow?: WorkflowDefinition
  autoSave?: boolean
  autoSaveDelay?: number
}

interface UseWorkflowReturn {
  // Workflow state
  nodes: Node[]
  edges: Edge[]
  setNodes: (nodes: Node[] | ((nodes: Node[]) => Node[])) => void
  setEdges: (edges: Edge[] | ((edges: Edge[]) => Edge[])) => void
  onNodesChange: (changes: any) => void
  onEdgesChange: (changes: any) => void
  
  // Workflow actions
  addNode: (type: string, position?: { x: number; y: number }) => void
  updateNode: (nodeId: string, updates: Partial<Node>) => void
  deleteNode: (nodeId: string) => void
  duplicateNode: (nodeId: string) => void
  
  // Workflow management
  saveWorkflow: () => WorkflowDefinition
  loadWorkflow: (workflow: WorkflowDefinition) => void
  resetWorkflow: () => void
  
  // Execution
  executeWorkflow: () => Promise<ExecutionResult>
  isExecuting: boolean
  
  // Validation
  validateWorkflow: () => { isValid: boolean; errors: string[] }
  
  // Undo/Redo
  undo: () => void
  redo: () => void
  canUndo: boolean
  canRedo: boolean
}

export function useWorkflow({
  initialWorkflow,
  autoSave = false,
  autoSaveDelay = 2000
}: UseWorkflowOptions = {}): UseWorkflowReturn {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialWorkflow?.nodes || [])
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialWorkflow?.edges || [])
  const [isExecuting, setIsExecuting] = useState(false)
  const [history, setHistory] = useState<WorkflowDefinition[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  // Auto-save functionality
  useEffect(() => {
    if (!autoSave) return
    
    const timeoutId = setTimeout(() => {
      const workflow = { nodes, edges }
      // Save to localStorage as backup
      localStorage.setItem('agentflowhub-autosave', JSON.stringify(workflow))
    }, autoSaveDelay)
    
    return () => clearTimeout(timeoutId)
  }, [nodes, edges, autoSave, autoSaveDelay])

  // History management
  const pushToHistory = useCallback((workflow: WorkflowDefinition) => {
    setHistory(prev => {
      const newHistory = prev.slice(0, historyIndex + 1)
      newHistory.push(workflow)
      return newHistory.slice(-50) // Keep last 50 states
    })
    setHistoryIndex(prev => prev + 1)
  }, [historyIndex])

  const addNode = useCallback((type: string, position = { x: 0, y: 0 }) => {
    const newNode: Node = {
      id: `${type}-${generateId()}`,
      type,
      position,
      data: {
        label: getDefaultNodeLabel(type),
        description: '',
        config: getDefaultNodeConfig(type),
      },
    }

    setNodes((nds) => {
      const updated = [...nds, newNode]
      pushToHistory({ nodes: updated, edges })
      return updated
    })
  }, [setNodes, edges, pushToHistory])

  const updateNode = useCallback((nodeId: string, updates: Partial<Node>) => {
    setNodes((nds) => {
      const updated = nds.map((node) =>
        node.id === nodeId ? { ...node, ...updates } : node
      )
      pushToHistory({ nodes: updated, edges })
      return updated
    })
  }, [setNodes, edges, pushToHistory])

  const deleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => {
      const updated = nds.filter((node) => node.id !== nodeId)
      pushToHistory({ nodes: updated, edges })
      return updated
    })
    
    setEdges((eds) => {
      const updated = eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId)
      return updated
    })
  }, [setNodes, setEdges, edges, pushToHistory])

  const duplicateNode = useCallback((nodeId: string) => {
    const nodeToDuplicate = nodes.find(node => node.id === nodeId)
    if (!nodeToDuplicate) return

    const duplicatedNode: Node = {
      ...nodeToDuplicate,
      id: `${nodeToDuplicate.type}-${generateId()}`,
      position: {
        x: nodeToDuplicate.position.x + 50,
        y: nodeToDuplicate.position.y + 50,
      },
      data: {
        ...nodeToDuplicate.data,
        label: `${nodeToDuplicate.data.label} (Copy)`,
      },
      selected: false,
    }

    setNodes((nds) => {
      const updated = [...nds, duplicatedNode]
      pushToHistory({ nodes: updated, edges })
      return updated
    })
  }, [nodes, edges, setNodes, pushToHistory])

  const saveWorkflow = useCallback((): WorkflowDefinition => {
    return { nodes, edges }
  }, [nodes, edges])

  const loadWorkflow = useCallback((workflow: WorkflowDefinition) => {
    setNodes(workflow.nodes)
    setEdges(workflow.edges)
    pushToHistory(workflow)
  }, [setNodes, setEdges, pushToHistory])

  const resetWorkflow = useCallback(() => {
    setNodes([])
    setEdges([])
    setHistory([])
    setHistoryIndex(-1)
  }, [setNodes, setEdges])

  const executeWorkflow = useCallback(async (): Promise<ExecutionResult> => {
    setIsExecuting(true)
    
    try {
      // TODO: Implement actual workflow execution
      await new Promise(resolve => setTimeout(resolve, 2000)) // Simulate execution
      
      const result: ExecutionResult = {
        success: true,
        data: { message: 'Workflow executed successfully' },
        duration: 2000,
        logs: [
          {
            level: 'info',
            message: 'Workflow execution started',
            timestamp: new Date(),
          },
          {
            level: 'info',
            message: 'Workflow execution completed',
            timestamp: new Date(),
          }
        ]
      }
      
      return result
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        duration: 0,
        logs: []
      }
    } finally {
      setIsExecuting(false)
    }
  }, [])

  const validateWorkflow = useCallback(() => {
    const errors: string[] = []
    
    // Check for trigger node
    const triggerNodes = nodes.filter(node => node.type === 'trigger')
    if (triggerNodes.length === 0) {
      errors.push('Workflow must have at least one trigger node')
    }
    if (triggerNodes.length > 1) {
      errors.push('Workflow can only have one trigger node')
    }
    
    // Check for orphaned nodes
    const connectedNodes = new Set<string>()
    edges.forEach(edge => {
      connectedNodes.add(edge.source)
      connectedNodes.add(edge.target)
    })
    
    const orphanedNodes = nodes.filter(node => 
      node.type !== 'trigger' && !connectedNodes.has(node.id)
    )
    
    if (orphanedNodes.length > 0) {
      errors.push(`${orphanedNodes.length} nodes are not connected to the workflow`)
    }
    
    // Check for circular dependencies
    const visited = new Set<string>()
    const recursionStack = new Set<string>()
    
    function hasCircularDependency(nodeId: string): boolean {
      visited.add(nodeId)
      recursionStack.add(nodeId)
      
      const outgoingEdges = edges.filter(edge => edge.source === nodeId)
      
      for (const edge of outgoingEdges) {
        if (!visited.has(edge.target)) {
          if (hasCircularDependency(edge.target)) {
            return true
          }
        } else if (recursionStack.has(edge.target)) {
          return true
        }
      }
      
      recursionStack.delete(nodeId)
      return false
    }
    
    for (const node of nodes) {
      if (!visited.has(node.id)) {
        if (hasCircularDependency(node.id)) {
          errors.push('Circular dependency detected in workflow')
          break
        }
      }
    }
    
    return {
      isValid: errors.length === 0,
      errors
    }
  }, [nodes, edges])

  const undo = useCallback(() => {
    if (historyIndex > 0) {
      const previousState = history[historyIndex - 1]
      setNodes(previousState.nodes)
      setEdges(previousState.edges)
      setHistoryIndex(prev => prev - 1)
    }
  }, [history, historyIndex, setNodes, setEdges])

  const redo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const nextState = history[historyIndex + 1]
      setNodes(nextState.nodes)
      setEdges(nextState.edges)
      setHistoryIndex(prev => prev + 1)
    }
  }, [history, historyIndex, setNodes, setEdges])

  return {
    nodes,
    edges,
    setNodes,
    setEdges,
    onNodesChange,
    onEdgesChange,
    addNode,
    updateNode,
    deleteNode,
    duplicateNode,
    saveWorkflow,
    loadWorkflow,
    resetWorkflow,
    executeWorkflow,
    isExecuting,
    validateWorkflow,
    undo,
    redo,
    canUndo: historyIndex > 0,
    canRedo: historyIndex < history.length - 1,
  }
}

// Helper functions
function getDefaultNodeLabel(type: string): string {
  const labels = {
    'trigger': 'Workflow Trigger',
    'ai-agent': 'AI Agent',
    'api-call': 'API Request',
    'conditional': 'If/Then Logic',
    'database': 'Database Query',
    'email': 'Send Email',
    'delay': 'Wait/Delay',
    'webhook': 'Webhook'
  }
  return labels[type as keyof typeof labels] || 'Unknown Node'
}

function getDefaultNodeConfig(type: string): any {
  const configs = {
    'trigger': {
      triggerType: 'manual'
    },
    'ai-agent': {
      model: 'gpt-4-turbo-preview',
      temperature: 0.7,
      maxTokens: 1000,
      systemPrompt: 'You are a helpful AI assistant.'
    },
    'api-call': {
      method: 'GET',
      headers: {},
      timeout: 30000
    },
    'conditional': {
      operator: 'equals',
      field: 'status',
      value: 'success'
    },
    'delay': {
      delay: 1000,
      unit: 'ms'
    }
  }
  
  return configs[type as keyof typeof configs] || {}
}