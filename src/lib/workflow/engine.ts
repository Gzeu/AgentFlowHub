import { WorkflowDefinition, ExecutionContext, ExecutionResult, WorkflowNode } from '@/types/workflow'
import { prisma } from '@/lib/prisma'
import { executeAgent } from './agents'
import { executeApiCall } from './integrations'
import { evaluateCondition } from './conditions'

export class WorkflowEngine {
  private context: ExecutionContext
  private variables: Map<string, any> = new Map()
  private executionLogs: any[] = []

  constructor(context: ExecutionContext) {
    this.context = context
    
    // Initialize variables from context
    Object.entries(context.variables || {}).forEach(([key, value]) => {
      this.variables.set(key, value)
    })
  }

  async execute(definition: WorkflowDefinition): Promise<ExecutionResult> {
    const startTime = Date.now()
    
    try {
      this.log('info', 'Starting workflow execution', {
        workflowId: this.context.workflowId,
        nodeCount: definition.nodes.length
      })

      // Find trigger node
      const triggerNode = definition.nodes.find(node => node.type === 'trigger')
      if (!triggerNode) {
        throw new Error('No trigger node found in workflow')
      }

      // Execute workflow starting from trigger
      const result = await this.executeNode(triggerNode, definition)
      
      const duration = Date.now() - startTime
      
      this.log('info', 'Workflow execution completed', {
        duration,
        success: true
      })

      return {
        success: true,
        data: result,
        duration,
        logs: this.executionLogs
      }
    } catch (error) {
      const duration = Date.now() - startTime
      const errorMessage = error instanceof Error ? error.message : 'Unknown error'
      
      this.log('error', 'Workflow execution failed', {
        error: errorMessage,
        duration
      })

      return {
        success: false,
        error: errorMessage,
        duration,
        logs: this.executionLogs
      }
    }
  }

  private async executeNode(
    node: WorkflowNode, 
    definition: WorkflowDefinition,
    visited: Set<string> = new Set()
  ): Promise<any> {
    // Prevent infinite loops
    if (visited.has(node.id)) {
      throw new Error(`Circular dependency detected at node ${node.id}`)
    }
    visited.add(node.id)

    this.log('info', `Executing node: ${node.data.label}`, {
      nodeId: node.id,
      nodeType: node.type
    })

    let result: any

    // Execute based on node type
    switch (node.type) {
      case 'trigger':
        result = this.context.variables // Pass through trigger data
        break
        
      case 'ai-agent':
        result = await executeAgent(node, this.getNodeInput(node, definition), this.context)
        break
        
      case 'api-call':
        result = await executeApiCall(node, this.getNodeInput(node, definition))
        break
        
      case 'conditional':
        const condition = await evaluateCondition(node, this.getNodeInput(node, definition))
        result = { condition, branch: condition ? 'true' : 'false' }
        break
        
      case 'delay':
        const delayMs = node.data.config?.delay || 1000
        await new Promise(resolve => setTimeout(resolve, delayMs))
        result = { delayed: delayMs }
        break
        
      default:
        throw new Error(`Unsupported node type: ${node.type}`)
    }

    // Store result in variables for next nodes
    this.variables.set(`node_${node.id}`, result)

    // Find and execute next nodes
    const nextNodes = this.getNextNodes(node.id, definition)
    
    if (nextNodes.length === 0) {
      return result // End of workflow
    }

    // Execute next nodes (parallel execution for multiple paths)
    const nextResults = await Promise.all(
      nextNodes.map(nextNode => this.executeNode(nextNode, definition, new Set(visited)))
    )

    return nextResults.length === 1 ? nextResults[0] : nextResults
  }

  private getNodeInput(node: WorkflowNode, definition: WorkflowDefinition): any {
    // Get input from connected edges
    const incomingEdges = definition.edges.filter(edge => edge.target === node.id)
    
    if (incomingEdges.length === 0) {
      return node.data.config || {}
    }

    // Combine inputs from all connected nodes
    const inputs: any = {}
    
    incomingEdges.forEach(edge => {
      const sourceResult = this.variables.get(`node_${edge.source}`)
      if (sourceResult) {
        inputs[edge.sourceHandle || 'default'] = sourceResult
      }
    })

    return { ...inputs, ...node.data.config }
  }

  private getNextNodes(nodeId: string, definition: WorkflowDefinition): WorkflowNode[] {
    const outgoingEdges = definition.edges.filter(edge => edge.source === nodeId)
    
    return outgoingEdges
      .map(edge => definition.nodes.find(node => node.id === edge.target)!)
      .filter(Boolean)
  }

  private log(level: 'debug' | 'info' | 'warn' | 'error', message: string, metadata?: any) {
    const logEntry = {
      level,
      message,
      timestamp: new Date(),
      metadata
    }
    
    this.executionLogs.push(logEntry)
    console.log(`[${level.toUpperCase()}] ${message}`, metadata || '')
  }

  // Static methods for workflow management
  static async saveExecution(
    workflowId: string,
    userId: string,
    result: ExecutionResult
  ): Promise<void> {
    await prisma.workflowExecution.create({
      data: {
        workflowId,
        userId,
        status: result.success ? 'COMPLETED' : 'FAILED',
        output: result.data,
        error: result.error,
        duration: result.duration,
        completedAt: new Date(),
        logs: {
          create: result.logs.map(log => ({
            level: log.level.toUpperCase() as any,
            message: log.message,
            timestamp: log.timestamp,
            metadata: log.metadata
          }))
        }
      }
    })
  }

  static async getExecutionHistory(workflowId: string, limit: number = 10) {
    return prisma.workflowExecution.findMany({
      where: { workflowId },
      orderBy: { startedAt: 'desc' },
      take: limit,
      include: {
        logs: {
          orderBy: { timestamp: 'asc' }
        }
      }
    })
  }
}