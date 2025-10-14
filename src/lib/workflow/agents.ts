import { WorkflowNode, ExecutionContext } from '@/types/workflow'
import { AI_PROVIDERS, calculateCost } from '@/lib/ai/providers'

// Agent execution function
export async function executeAgent(
  node: WorkflowNode,
  input: any,
  context: ExecutionContext
): Promise<any> {
  const agentConfig = node.data.agent
  if (!agentConfig) {
    throw new Error('No agent configuration found')
  }

  try {
    const provider = AI_PROVIDERS[agentConfig.model.provider]
    if (!provider) {
      throw new Error(`Unsupported AI provider: ${agentConfig.model.provider}`)
    }

    // Prepare the request based on provider
    const response = await callAIProvider(
      provider,
      agentConfig,
      input,
      context
    )

    // Track token usage and cost
    const tokensUsed = response.usage?.total_tokens || 0
    const cost = calculateCost(
      agentConfig.model.provider,
      agentConfig.model.model,
      response.usage?.prompt_tokens || 0,
      response.usage?.completion_tokens || 0
    )

    return {
      content: response.content,
      tokensUsed,
      cost,
      model: agentConfig.model.model,
      provider: agentConfig.model.provider,
      timestamp: new Date().toISOString()
    }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error'
    throw new Error(`Agent execution failed: ${errorMessage}`)
  }
}

// AI Provider API calls
async function callAIProvider(
  provider: any,
  agentConfig: any,
  input: any,
  context: ExecutionContext
): Promise<any> {
  const { model, systemPrompt, temperature, maxTokens } = agentConfig
  
  // Build the prompt
  const messages = [
    {
      role: 'system',
      content: systemPrompt
    },
    {
      role: 'user',
      content: typeof input === 'string' ? input : JSON.stringify(input)
    }
  ]

  // Provider-specific implementations
  switch (provider.id) {
    case 'openai':
      return callOpenAI(model.model, messages, temperature, maxTokens)
      
    case 'anthropic':
      return callAnthropic(model.model, messages, temperature, maxTokens)
      
    case 'google':
      return callGoogleAI(model.model, messages, temperature, maxTokens)
      
    case 'groq':
      return callGroq(model.model, messages, temperature, maxTokens)
      
    default:
      throw new Error(`Provider ${provider.id} not implemented`)
  }
}

// OpenAI implementation
async function callOpenAI(
  model: string,
  messages: any[],
  temperature: number,
  maxTokens: number
): Promise<any> {
  const response = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model,
      messages,
      temperature,
      max_tokens: maxTokens
    })
  })

  if (!response.ok) {
    throw new Error(`OpenAI API error: ${response.statusText}`)
  }

  const data = await response.json()
  
  return {
    content: data.choices[0].message.content,
    usage: data.usage,
    model: data.model
  }
}

// Anthropic implementation
async function callAnthropic(
  model: string,
  messages: any[],
  temperature: number,
  maxTokens: number
): Promise<any> {
  // Extract system message
  const systemMessage = messages.find(m => m.role === 'system')
  const userMessages = messages.filter(m => m.role !== 'system')

  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.ANTHROPIC_API_KEY}`,
      'Content-Type': 'application/json',
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model,
      messages: userMessages,
      system: systemMessage?.content,
      temperature,
      max_tokens: maxTokens
    })
  })

  if (!response.ok) {
    throw new Error(`Anthropic API error: ${response.statusText}`)
  }

  const data = await response.json()
  
  return {
    content: data.content[0].text,
    usage: data.usage,
    model: data.model
  }
}

// Google AI implementation (placeholder)
async function callGoogleAI(
  model: string,
  messages: any[],
  temperature: number,
  maxTokens: number
): Promise<any> {
  // TODO: Implement Google AI API
  throw new Error('Google AI provider not yet implemented')
}

// Groq implementation (placeholder)
async function callGroq(
  model: string,
  messages: any[],
  temperature: number,
  maxTokens: number
): Promise<any> {
  // TODO: Implement Groq API
  throw new Error('Groq provider not yet implemented')
}

// Agent Templates
export const AGENT_TEMPLATES = {
  'content-writer': {
    name: 'Content Writer Agent',
    type: 'content-generator' as const,
    systemPrompt: `You are a professional content writer. Create high-quality, engaging content based on the provided topic and requirements. 
    
Guidelines:
    - Write in a clear, engaging style
    - Use proper structure with headers and sections
    - Include relevant keywords naturally
    - Provide actionable insights
    - Maintain consistent tone throughout`,
    temperature: 0.7,
    maxTokens: 2000,
    tools: ['web-search', 'content-optimizer']
  },
  
  'data-analyst': {
    name: 'Data Analysis Agent',
    type: 'data-processor' as const,
    systemPrompt: `You are a data analysis expert. Analyze the provided data and extract meaningful insights.
    
Capabilities:
    - Statistical analysis
    - Trend identification
    - Data visualization recommendations
    - Actionable business insights
    - Clear explanations of findings`,
    temperature: 0.3,
    maxTokens: 1500,
    tools: ['data-processor', 'chart-generator']
  },
  
  'customer-support': {
    name: 'Customer Support Agent',
    type: 'conversational' as const,
    systemPrompt: `You are a helpful customer support agent. Assist customers with their questions and issues professionally.
    
Approach:
    - Be empathetic and understanding
    - Provide clear, step-by-step solutions
    - Escalate complex issues when needed
    - Maintain a friendly, professional tone
    - Ask clarifying questions when necessary`,
    temperature: 0.5,
    maxTokens: 1000,
    tools: ['knowledge-base', 'ticket-system']
  },
  
  'researcher': {
    name: 'Research Agent',
    type: 'researcher' as const,
    systemPrompt: `You are a thorough researcher. Conduct comprehensive research on given topics and provide detailed, well-sourced information.
    
Process:
    - Gather information from multiple sources
    - Verify facts and cross-reference
    - Organize findings logically
    - Cite sources when possible
    - Identify knowledge gaps`,
    temperature: 0.4,
    maxTokens: 2500,
    tools: ['web-search', 'document-analyzer', 'fact-checker']
  }
} as const

export type AgentTemplate = keyof typeof AGENT_TEMPLATES