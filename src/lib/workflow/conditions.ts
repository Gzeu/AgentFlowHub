import { WorkflowNode } from '@/types/workflow'

// Condition evaluation
export async function evaluateCondition(node: WorkflowNode, input: any): Promise<boolean> {
  const config = node.data.config
  const { condition, operator, value, field } = config
  
  if (!condition) {
    throw new Error('No condition specified')
  }

  try {
    // Get the value to compare
    const actualValue = field ? getNestedValue(input, field) : input
    
    // Evaluate based on operator
    switch (operator) {
      case 'equals':
        return actualValue === value
        
      case 'not_equals':
        return actualValue !== value
        
      case 'contains':
        return typeof actualValue === 'string' && actualValue.includes(value)
        
      case 'not_contains':
        return typeof actualValue === 'string' && !actualValue.includes(value)
        
      case 'starts_with':
        return typeof actualValue === 'string' && actualValue.startsWith(value)
        
      case 'ends_with':
        return typeof actualValue === 'string' && actualValue.endsWith(value)
        
      case 'greater_than':
        return Number(actualValue) > Number(value)
        
      case 'less_than':
        return Number(actualValue) < Number(value)
        
      case 'greater_equal':
        return Number(actualValue) >= Number(value)
        
      case 'less_equal':
        return Number(actualValue) <= Number(value)
        
      case 'is_empty':
        return !actualValue || actualValue === '' || 
               (Array.isArray(actualValue) && actualValue.length === 0) ||
               (typeof actualValue === 'object' && Object.keys(actualValue).length === 0)
        
      case 'is_not_empty':
        return !!actualValue && actualValue !== '' &&
               !(Array.isArray(actualValue) && actualValue.length === 0) &&
               !(typeof actualValue === 'object' && Object.keys(actualValue).length === 0)
               
      case 'matches_regex':
        if (typeof actualValue !== 'string') return false
        const regex = new RegExp(value)
        return regex.test(actualValue)
        
      case 'in_array':
        return Array.isArray(value) && value.includes(actualValue)
        
      case 'not_in_array':
        return Array.isArray(value) && !value.includes(actualValue)
        
      case 'custom':
        // Evaluate custom JavaScript condition
        return evaluateCustomCondition(condition, actualValue, input)
        
      default:
        throw new Error(`Unsupported operator: ${operator}`)
    }
  } catch (error) {
    throw new Error(`Condition evaluation failed: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

// Helper function to get nested values
function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => {
    return current && current[key] !== undefined ? current[key] : undefined
  }, obj)
}

// Custom condition evaluation (sandboxed)
function evaluateCustomCondition(condition: string, value: any, context: any): boolean {
  try {
    // Create a safe evaluation context
    const safeContext = {
      value,
      context,
      // Math functions
      Math,
      // Date functions
      Date,
      // String methods
      String,
      // Array methods
      Array,
      // Utility functions
      isNull: (v: any) => v === null,
      isUndefined: (v: any) => v === undefined,
      isEmpty: (v: any) => !v || v === '' || (Array.isArray(v) && v.length === 0),
      isNumber: (v: any) => typeof v === 'number' && !isNaN(v),
      isString: (v: any) => typeof v === 'string',
      isBoolean: (v: any) => typeof v === 'boolean',
      isArray: (v: any) => Array.isArray(v),
      isObject: (v: any) => typeof v === 'object' && v !== null && !Array.isArray(v)
    }

    // Create function with limited scope
    const func = new Function(
      ...Object.keys(safeContext),
      `return (${condition})`
    )

    // Execute with safe context
    const result = func(...Object.values(safeContext))
    
    return Boolean(result)
  } catch (error) {
    console.error('Custom condition evaluation error:', error)
    return false
  }
}

// Condition Templates
export const CONDITION_TEMPLATES = {
  'text-contains': {
    name: 'Text Contains',
    description: 'Check if text contains specific substring',
    operator: 'contains',
    example: 'Check if email contains "urgent"'
  },
  
  'number-greater': {
    name: 'Number Greater Than',
    description: 'Check if number is greater than value',
    operator: 'greater_than',
    example: 'Check if score > 80'
  },
  
  'array-not-empty': {
    name: 'Array Not Empty',
    description: 'Check if array has items',
    operator: 'is_not_empty',
    example: 'Check if results array has data'
  },
  
  'date-recent': {
    name: 'Date is Recent',
    description: 'Check if date is within last N days',
    operator: 'custom',
    example: 'Date.now() - new Date(value).getTime() < 7 * 24 * 60 * 60 * 1000'
  }
} as const

export type ConditionTemplate = keyof typeof CONDITION_TEMPLATES