import { Node, Edge } from 'reactflow'

// Workflow Types
export interface WorkflowDefinition {
  nodes: WorkflowNode[]
  edges: WorkflowEdge[]
  viewport?: {
    x: number
    y: number
    zoom: number
  }
}

export interface WorkflowNode extends Node {
  id: string
  type: WorkflowNodeType
  position: { x: number; y: number }
  data: WorkflowNodeData
  selected?: boolean
  dragging?: boolean
}

export interface WorkflowEdge extends Edge {
  id: string
  source: string
  target: string
  sourceHandle?: string
  targetHandle?: string
  type?: string
  animated?: boolean
  style?: React.CSSProperties
  data?: any
}

export interface WorkflowNodeData {
  label: string
  description?: string
  icon?: string
  config?: Record<string, any>
  inputs?: WorkflowInput[]
  outputs?: WorkflowOutput[]
  agent?: AgentConfig
  status?: NodeExecutionStatus
  lastExecution?: {
    timestamp: Date
    duration: number
    status: 'success' | 'error'
    message?: string
  }
}

export interface WorkflowInput {
  id: string
  name: string
  type: InputType
  required: boolean
  defaultValue?: any
  description?: string
  validation?: {
    min?: number
    max?: number
    pattern?: string
    options?: string[]
  }
}

export interface WorkflowOutput {
  id: string
  name: string
  type: OutputType
  description?: string
}

// Node Types
export type WorkflowNodeType =
  | 'trigger'
  | 'ai-agent'
  | 'api-call'
  | 'data-processor'
  | 'conditional'
  | 'loop'
  | 'delay'
  | 'webhook'
  | 'email'
  | 'database'
  | 'custom'

export type InputType =
  | 'text'
  | 'number'
  | 'boolean'
  | 'select'
  | 'multi-select'
  | 'json'
  | 'file'
  | 'date'
  | 'email'
  | 'url'

export type OutputType =
  | 'text'
  | 'number'
  | 'boolean'
  | 'json'
  | 'file'
  | 'array'
  | 'object'

export type NodeExecutionStatus =
  | 'idle'
  | 'running'
  | 'completed'
  | 'error'
  | 'skipped'

// Agent Types
export interface AgentConfig {
  id: string
  name: string
  type: AgentType
  model: AIModel
  temperature: number
  maxTokens: number
  systemPrompt: string
  tools: AgentTool[]
  memoryEnabled: boolean
  context?: {
    maxHistory: number
    summaryEnabled: boolean
  }
}

export type AgentType =
  | 'conversational'
  | 'task-executor'
  | 'data-processor'
  | 'content-generator'
  | 'researcher'
  | 'coordinator'
  | 'custom'

export interface AIModel {
  provider: 'openai' | 'anthropic' | 'google' | 'groq' | 'perplexity'
  model: string
  maxTokens: number
  costPer1KTokens: {
    input: number
    output: number
  }
}

export interface AgentTool {
  id: string
  name: string
  description: string
  type: 'function' | 'api' | 'webhook' | 'database' | 'file'
  config: Record<string, any>
  enabled: boolean
}

// Execution Types
export interface ExecutionContext {
  workflowId: string
  executionId: string
  userId: string
  variables: Record<string, any>
  metadata: Record<string, any>
  startTime: Date
}

export interface ExecutionResult {
  success: boolean
  data?: any
  error?: string
  duration: number
  tokensUsed?: number
  cost?: number
  logs: ExecutionLog[]
}

export interface ExecutionLog {
  level: 'debug' | 'info' | 'warn' | 'error'
  message: string
  timestamp: Date
  nodeId?: string
  metadata?: Record<string, any>
}

// API Types
export interface CreateWorkflowRequest {
  name: string
  description?: string
  definition: WorkflowDefinition
  tags?: string[]
  category?: string
  isPublic?: boolean
  isTemplate?: boolean
}

export interface UpdateWorkflowRequest {
  name?: string
  description?: string
  definition?: WorkflowDefinition
  status?: WorkflowStatus
  tags?: string[]
  category?: string
  isPublic?: boolean
  isTemplate?: boolean
}

export interface ExecuteWorkflowRequest {
  workflowId: string
  input?: Record<string, any>
  context?: Record<string, any>
}

// Utility Types
export type WorkflowStatus = 'DRAFT' | 'PUBLISHED' | 'ARCHIVED' | 'DEPRECATED'
export type ExecutionStatus = 'PENDING' | 'RUNNING' | 'COMPLETED' | 'FAILED' | 'CANCELLED' | 'TIMEOUT'