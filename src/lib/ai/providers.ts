// AI Provider Configurations
export interface AIProvider {
  id: string
  name: string
  baseUrl: string
  models: AIModelConfig[]
  defaultModel: string
  apiKeyRequired: boolean
  rateLimits: {
    requestsPerMinute: number
    tokensPerMinute: number
  }
  pricing: {
    input: number  // per 1K tokens
    output: number // per 1K tokens
  }
}

export interface AIModelConfig {
  id: string
  name: string
  contextLength: number
  maxOutputTokens: number
  supportsFunctions: boolean
  supportsVision: boolean
  pricing: {
    input: number
    output: number
  }
}

// Supported AI Providers
export const AI_PROVIDERS: Record<string, AIProvider> = {
  openai: {
    id: 'openai',
    name: 'OpenAI',
    baseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4-turbo-preview',
    apiKeyRequired: true,
    rateLimits: {
      requestsPerMinute: 500,
      tokensPerMinute: 150000
    },
    pricing: {
      input: 0.01,
      output: 0.03
    },
    models: [
      {
        id: 'gpt-4-turbo-preview',
        name: 'GPT-4 Turbo',
        contextLength: 128000,
        maxOutputTokens: 4096,
        supportsFunctions: true,
        supportsVision: true,
        pricing: { input: 0.01, output: 0.03 }
      },
      {
        id: 'gpt-3.5-turbo',
        name: 'GPT-3.5 Turbo',
        contextLength: 16385,
        maxOutputTokens: 4096,
        supportsFunctions: true,
        supportsVision: false,
        pricing: { input: 0.001, output: 0.002 }
      }
    ]
  },
  
  anthropic: {
    id: 'anthropic',
    name: 'Anthropic',
    baseUrl: 'https://api.anthropic.com/v1',
    defaultModel: 'claude-3-sonnet-20240229',
    apiKeyRequired: true,
    rateLimits: {
      requestsPerMinute: 50,
      tokensPerMinute: 40000
    },
    pricing: {
      input: 0.003,
      output: 0.015
    },
    models: [
      {
        id: 'claude-3-opus-20240229',
        name: 'Claude 3 Opus',
        contextLength: 200000,
        maxOutputTokens: 4096,
        supportsFunctions: true,
        supportsVision: true,
        pricing: { input: 0.015, output: 0.075 }
      },
      {
        id: 'claude-3-sonnet-20240229',
        name: 'Claude 3 Sonnet',
        contextLength: 200000,
        maxOutputTokens: 4096,
        supportsFunctions: true,
        supportsVision: true,
        pricing: { input: 0.003, output: 0.015 }
      }
    ]
  },
  
  google: {
    id: 'google',
    name: 'Google AI',
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    defaultModel: 'gemini-1.5-pro',
    apiKeyRequired: true,
    rateLimits: {
      requestsPerMinute: 60,
      tokensPerMinute: 32000
    },
    pricing: {
      input: 0.00125,
      output: 0.005
    },
    models: [
      {
        id: 'gemini-1.5-pro',
        name: 'Gemini 1.5 Pro',
        contextLength: 2000000,
        maxOutputTokens: 8192,
        supportsFunctions: true,
        supportsVision: true,
        pricing: { input: 0.00125, output: 0.005 }
      },
      {
        id: 'gemini-1.5-flash',
        name: 'Gemini 1.5 Flash',
        contextLength: 1000000,
        maxOutputTokens: 8192,
        supportsFunctions: true,
        supportsVision: true,
        pricing: { input: 0.000125, output: 0.0005 }
      }
    ]
  },
  
  groq: {
    id: 'groq',
    name: 'Groq',
    baseUrl: 'https://api.groq.com/openai/v1',
    defaultModel: 'llama3-70b-8192',
    apiKeyRequired: true,
    rateLimits: {
      requestsPerMinute: 30,
      tokensPerMinute: 6000
    },
    pricing: {
      input: 0.0008,
      output: 0.0008
    },
    models: [
      {
        id: 'llama3-70b-8192',
        name: 'Llama 3 70B',
        contextLength: 8192,
        maxOutputTokens: 4096,
        supportsFunctions: false,
        supportsVision: false,
        pricing: { input: 0.0008, output: 0.0008 }
      },
      {
        id: 'mixtral-8x7b-32768',
        name: 'Mixtral 8x7B',
        contextLength: 32768,
        maxOutputTokens: 4096,
        supportsFunctions: false,
        supportsVision: false,
        pricing: { input: 0.00027, output: 0.00027 }
      }
    ]
  }
}

// Helper functions
export function getProvider(providerId: string): AIProvider | undefined {
  return AI_PROVIDERS[providerId]
}

export function getModel(providerId: string, modelId: string): AIModelConfig | undefined {
  const provider = getProvider(providerId)
  return provider?.models.find(model => model.id === modelId)
}

export function calculateCost(
  providerId: string,
  modelId: string,
  inputTokens: number,
  outputTokens: number
): number {
  const model = getModel(providerId, modelId)
  if (!model) return 0
  
  const inputCost = (inputTokens / 1000) * model.pricing.input
  const outputCost = (outputTokens / 1000) * model.pricing.output
  
  return inputCost + outputCost
}

export function getAllModels(): AIModelConfig[] {
  return Object.values(AI_PROVIDERS)
    .flatMap(provider => 
      provider.models.map(model => ({
        ...model,
        providerId: provider.id,
        providerName: provider.name
      }))
    )
}

export function getPopularModels(): AIModelConfig[] {
  return [
    getModel('openai', 'gpt-4-turbo-preview')!,
    getModel('anthropic', 'claude-3-sonnet-20240229')!,
    getModel('google', 'gemini-1.5-pro')!,
    getModel('groq', 'llama3-70b-8192')!
  ].filter(Boolean)
}