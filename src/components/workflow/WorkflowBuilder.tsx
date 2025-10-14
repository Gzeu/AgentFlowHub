"use client"

import React, { useCallback, useState } from 'react'
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type Connection,
  type NodeTypes,
} from 'reactflow'
import 'reactflow/dist/style.css'

import { WorkflowNode } from './nodes/WorkflowNode'
import { AgentNode } from './nodes/AgentNode'
import { TriggerNode } from './nodes/TriggerNode'
import { ConditionNode } from './nodes/ConditionNode'
import { WorkflowToolbar } from './WorkflowToolbar'
import { NodePanel } from './NodePanel'
import { WorkflowDefinition } from '@/types/workflow'

const nodeTypes: NodeTypes = {
  'workflow': WorkflowNode,
  'ai-agent': AgentNode,
  'trigger': TriggerNode,
  'conditional': ConditionNode,
}

interface WorkflowBuilderProps {
  initialWorkflow?: WorkflowDefinition
  onSave?: (workflow: WorkflowDefinition) => void
  onExecute?: (workflow: WorkflowDefinition) => void
  className?: string
}

export function WorkflowBuilder({
  initialWorkflow,
  onSave,
  onExecute,
  className
}: WorkflowBuilderProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialWorkflow?.nodes || [])
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialWorkflow?.edges || [])
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [isPanelOpen, setIsPanelOpen] = useState(false)

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  )

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
    setIsPanelOpen(true)
  }, [])

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
    setIsPanelOpen(false)
  }, [])

  const addNode = useCallback((type: string) => {
    const newNode: Node = {
      id: `${type}-${Date.now()}`,
      type,
      position: {
        x: Math.random() * 400,
        y: Math.random() * 300,
      },
      data: {
        label: `New ${type.replace('-', ' ')}`,
        config: {},
      },
    }

    setNodes((nds) => [...nds, newNode])
  }, [setNodes])

  const updateNode = useCallback((nodeId: string, updates: Partial<Node>) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === nodeId ? { ...node, ...updates } : node
      )
    )
  }, [setNodes])

  const deleteNode = useCallback((nodeId: string) => {
    setNodes((nds) => nds.filter((node) => node.id !== nodeId))
    setEdges((eds) => eds.filter((edge) => edge.source !== nodeId && edge.target !== nodeId))
    
    if (selectedNode?.id === nodeId) {
      setSelectedNode(null)
      setIsPanelOpen(false)
    }
  }, [setNodes, setEdges, selectedNode])

  const handleSave = useCallback(() => {
    const workflow: WorkflowDefinition = {
      nodes,
      edges,
    }
    onSave?.(workflow)
  }, [nodes, edges, onSave])

  const handleExecute = useCallback(() => {
    const workflow: WorkflowDefinition = {
      nodes,
      edges,
    }
    onExecute?.(workflow)
  }, [nodes, edges, onExecute])

  return (
    <div className={cn("relative w-full h-full", className)}>
      {/* Toolbar */}
      <WorkflowToolbar
        onAddNode={addNode}
        onSave={handleSave}
        onExecute={handleExecute}
        className="absolute top-4 left-4 z-10"
      />

      {/* React Flow Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        onPaneClick={onPaneClick}
        nodeTypes={nodeTypes}
        className="bg-gray-50 dark:bg-gray-900"
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
        minZoom={0.2}
        maxZoom={2}
        attributionPosition="bottom-left"
      >
        <Background 
          variant="dots" 
          gap={20} 
          size={1} 
          className="opacity-50"
        />
        <Controls 
          className="bg-background border border-border shadow-lg rounded-lg"
          showZoom
          showFitView
          showInteractive
        />
        <MiniMap 
          className="bg-background border border-border shadow-lg rounded-lg"
          nodeStrokeWidth={3}
          zoomable
          pannable
        />
      </ReactFlow>

      {/* Node Configuration Panel */}
      {isPanelOpen && selectedNode && (
        <NodePanel
          node={selectedNode}
          onUpdate={(updates) => updateNode(selectedNode.id, updates)}
          onDelete={() => deleteNode(selectedNode.id)}
          onClose={() => setIsPanelOpen(false)}
          className="absolute top-0 right-0 w-96 h-full z-20"
        />
      )}
    </div>
  )
}