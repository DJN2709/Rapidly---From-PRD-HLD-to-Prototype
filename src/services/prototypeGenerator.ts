// Interactive Prototype Generator - creates real clickable apps from documents

import { Screen, UIComponent } from '../store/prototypeStore'

// Royalty Studio Design System
interface RoyaltyStudioStyling {
  title: string
  icon: string
  gradient: string
  borderColor: string
  iconColor: string
  initialCount: number
  subtext: string
  trend: string
}

// Get Royalty Studio styling based on entity type
function getRoyaltyStudioStyling(entity: string, index: number): RoyaltyStudioStyling {
  const entityLower = entity.toLowerCase()
  
  // Define entity-specific styling
  const stylingMap: { [key: string]: RoyaltyStudioStyling } = {
    contract: {
      title: 'Contracts',
      icon: 'FileText',
      gradient: 'linear-gradient(135deg, rgba(93, 173, 226, 0.1) 0%, rgba(139, 123, 232, 0.1) 100%)',
      borderColor: '1px solid rgba(93, 173, 226, 0.3)',
      iconColor: '#5DADE2',
      initialCount: 247,
      subtext: '18 pending review',
      trend: '+12.5% from last month'
    },
    user: {
      title: 'Users',
      icon: 'Users',
      gradient: 'linear-gradient(135deg, rgba(139, 123, 232, 0.1) 0%, rgba(77, 212, 172, 0.1) 100%)',
      borderColor: '1px solid rgba(139, 123, 232, 0.3)',
      iconColor: '#8B7BE8',
      initialCount: 1203,
      subtext: '15 active this week',
      trend: '+8.2% growth'
    },
    task: {
      title: 'Tasks',
      icon: 'CheckSquare',
      gradient: 'linear-gradient(135deg, rgba(255, 183, 77, 0.1) 0%, rgba(255, 107, 122, 0.1) 100%)',
      borderColor: '1px solid rgba(255, 183, 77, 0.3)',
      iconColor: '#FFB74D',
      initialCount: 42,
      subtext: '8 due today',
      trend: '-5 from yesterday'
    },
    payment: {
      title: 'Payments',
      icon: 'DollarSign',
      gradient: 'linear-gradient(135deg, rgba(77, 212, 172, 0.1) 0%, rgba(93, 173, 226, 0.1) 100%)',
      borderColor: '1px solid rgba(77, 212, 172, 0.3)',
      iconColor: '#4DD4AC',
      initialCount: 89456,
      subtext: '$2.4M processed',
      trend: '+18.7% this quarter'
    },
    report: {
      title: 'Reports',
      icon: 'BarChart2',
      gradient: 'linear-gradient(135deg, rgba(139, 123, 232, 0.1) 0%, rgba(255, 107, 122, 0.1) 100%)',
      borderColor: '1px solid rgba(139, 123, 232, 0.3)',
      iconColor: '#8B7BE8',
      initialCount: 156,
      subtext: '12 generated today',
      trend: '+24 this week'
    },
    data: {
      title: 'Data Records',
      icon: 'Database',
      gradient: 'linear-gradient(135deg, rgba(93, 173, 226, 0.1) 0%, rgba(77, 212, 172, 0.1) 100%)',
      borderColor: '1px solid rgba(93, 173, 226, 0.3)',
      iconColor: '#5DADE2',
      initialCount: 15847,
      subtext: '2.3k added this month',
      trend: '+15.3% growth'
    },
    item: {
      title: 'Items',
      icon: 'Package',
      gradient: 'linear-gradient(135deg, rgba(77, 212, 172, 0.1) 0%, rgba(255, 183, 77, 0.1) 100%)',
      borderColor: '1px solid rgba(77, 212, 172, 0.3)',
      iconColor: '#4DD4AC',
      initialCount: 892,
      subtext: '67 in stock',
      trend: '+34 this week'
    },
    entity: {
      title: 'Entities',
      icon: 'Grid',
      gradient: 'linear-gradient(135deg, rgba(255, 183, 77, 0.1) 0%, rgba(139, 123, 232, 0.1) 100%)',
      borderColor: '1px solid rgba(255, 183, 77, 0.3)',
      iconColor: '#FFB74D',
      initialCount: 342,
      subtext: '23 active',
      trend: '+5.8% this month'
    }
  }
  
  // Find matching styling or use default based on index
  let styling = stylingMap[entityLower]
  
  if (!styling) {
    // Use cycling colors for unknown entities
    const colors = [
      { gradient: 'linear-gradient(135deg, rgba(93, 173, 226, 0.1) 0%, rgba(139, 123, 232, 0.1) 100%)', border: '1px solid rgba(93, 173, 226, 0.3)', icon: '#5DADE2', iconName: 'Layers' },
      { gradient: 'linear-gradient(135deg, rgba(139, 123, 232, 0.1) 0%, rgba(77, 212, 172, 0.1) 100%)', border: '1px solid rgba(139, 123, 232, 0.3)', icon: '#8B7BE8', iconName: 'Box' },
      { gradient: 'linear-gradient(135deg, rgba(77, 212, 172, 0.1) 0%, rgba(255, 183, 77, 0.1) 100%)', border: '1px solid rgba(77, 212, 172, 0.3)', icon: '#4DD4AC', iconName: 'Folder' },
      { gradient: 'linear-gradient(135deg, rgba(255, 183, 77, 0.1) 0%, rgba(255, 107, 122, 0.1) 100%)', border: '1px solid rgba(255, 183, 77, 0.3)', icon: '#FFB74D', iconName: 'Star' }
    ]
    
    const color = colors[index % colors.length]
    styling = {
      title: entity.charAt(0).toUpperCase() + entity.slice(1) + 's',
      icon: color.iconName,
      gradient: color.gradient,
      borderColor: color.border,
      iconColor: color.icon,
      initialCount: Math.floor(Math.random() * 500) + 50,
      subtext: `Manage ${entity} records`,
      trend: `+${Math.floor(Math.random() * 30)}% growth`
    }
  }
  
  return styling
}

interface ParsedDoc {
  title: string
  sections: {
    name: string
    content: string
    type: 'feature' | 'flow' | 'screen' | 'data' | 'text' | 'current-state' | 'future-state' | 'phase' | 'requirements'
  }[]
  features: string[]
  screens: string[]
  flows: string[]
  hasCurrentState: boolean
  hasFutureState: boolean
  phases: string[]
  requirements: Requirement[]
}

interface Requirement {
  id: string
  text: string
  action: 'create' | 'view' | 'edit' | 'delete' | 'filter' | 'search' | 'calculate' | 'submit' | 'upload' | 'download' | 'other'
  entity: string
  priority?: 'high' | 'medium' | 'low'
}

// Extract requirements and their actions
function parseRequirements(text: string): Requirement[] {
  const requirements: Requirement[] = []
  const lines = text.split('\n').filter(l => l.trim())
  
  const actionPatterns = {
    create: /\b(create|add|new|insert|register|configure)\b/i,
    view: /\b(view|see|display|show|browse|list|visualize)\b/i,
    edit: /\b(edit|update|modify|change|adjust)\b/i,
    delete: /\b(delete|remove|cancel|archive)\b/i,
    filter: /\b(filter|sort|group|organize)\b/i,
    search: /\b(search|find|query|lookup)\b/i,
    calculate: /\b(calculate|compute|process|run|generate)\b/i,
    submit: /\b(submit|send|approve|confirm)\b/i,
    upload: /\b(upload|import|attach)\b/i,
    download: /\b(download|export|extract)\b/i,
  }
  
  lines.forEach((line, idx) => {
    const lower = line.toLowerCase()
    
    // Check if line contains requirement language
    if (line.match(/^[-•*\d.]/) || lower.includes('user can') || lower.includes('able to') || lower.includes('should') || lower.includes('must')) {
      let action: Requirement['action'] = 'other'
      let entity = 'item'
      
      // Detect action
      for (const [actionKey, pattern] of Object.entries(actionPatterns)) {
        if (pattern.test(line)) {
          action = actionKey as Requirement['action']
          break
        }
      }
      
      // Try to extract entity (noun after action verb)
      const entities = line.match(/\b(task|user|report|data|file|form|item|calculator|configuration|entity|product|add-on|bundle|payment|contract|system)\b/gi)
      if (entities && entities.length > 0) {
        entity = entities[0].toLowerCase()
      }
      
      requirements.push({
        id: `req-${idx}`,
        text: line.replace(/^[-•*\d.\s]+/, '').trim(),
        action,
        entity,
      })
    }
  })
  
  return requirements
}

export function parseDocumentStructure(text: string): ParsedDoc {
  const lines = text.split('\n').filter(l => l.trim())
  
  const title = lines[0]?.trim() || 'App Prototype'
  const sections: ParsedDoc['sections'] = []
  const features: string[] = []
  const screens: string[] = []
  const flows: string[] = []
  const phases: string[] = []
  const requirements: Requirement[] = []
  let hasCurrentState = false
  let hasFutureState = false
  
  let currentSection: ParsedDoc['sections'][0] = { name: '', content: '', type: 'text' }
  
  lines.forEach((line, idx) => {
    const lower = line.toLowerCase()
    
    // Detect section headers
    if (lower.includes('requirement') || lower.includes('functional') || lower.includes('user stor')) {
      if (currentSection.content) sections.push(currentSection)
      currentSection = { name: line.trim(), content: '', type: 'requirements' }
    } else if (lower.includes('current state') || lower.includes('as-is') || lower.includes('today')) {
      if (currentSection.content) sections.push(currentSection)
      currentSection = { name: line.trim(), content: '', type: 'current-state' }
      hasCurrentState = true
    } else if (lower.includes('future state') || lower.includes('ideal state') || lower.includes('to-be') || lower.includes('desired outcome')) {
      if (currentSection.content) sections.push(currentSection)
      currentSection = { name: line.trim(), content: '', type: 'future-state' }
      hasFutureState = true
    } else if (lower.match(/phase\s*\d+/)) {
      if (currentSection.content) sections.push(currentSection)
      currentSection = { name: line.trim(), content: '', type: 'phase' }
      phases.push(line.trim())
    } else if (lower.includes('feature') || lower.includes('key feature')) {
      if (currentSection.content) sections.push(currentSection)
      currentSection = { name: line.trim(), content: '', type: 'feature' }
    } else if (lower.includes('screen') || lower.includes('page') || lower.includes('view')) {
      if (currentSection.content) sections.push(currentSection)
      currentSection = { name: line.trim(), content: '', type: 'screen' }
    } else if (lower.includes('flow') || lower.includes('workflow') || lower.includes('process')) {
      if (currentSection.content) sections.push(currentSection)
      currentSection = { name: line.trim(), content: '', type: 'flow' }
    } else if (lower.includes('data') || lower.includes('model') || lower.includes('schema')) {
      if (currentSection.content) sections.push(currentSection)
      currentSection = { name: line.trim(), content: '', type: 'data' }
    } else {
      currentSection.content += line + '\n'
    }
    
    // Extract features
    if (line.match(/^[-•*\d.]/)) {
      const feature = line.replace(/^[-•*\d.\s]+/, '').trim()
      if (feature.length > 10) features.push(feature)
    }
    
    // Extract screens
    if (lower.includes('screen') || lower.includes('page:')) {
      screens.push(line.replace(/[-•*\d.\s]+/, '').trim())
    }
    
    // Extract flows
    if (line.match(/^\d+\./)) {
      flows.push(line.replace(/^\d+\.\s*/, '').trim())
    }
  })
  
  if (currentSection.content) sections.push(currentSection)
  
  // Parse requirements from the entire document
  requirements.push(...parseRequirements(text))
  
  return { title, sections, features, screens, flows, hasCurrentState, hasFutureState, phases, requirements }
}

// Generate Mermaid diagram for process flows
function generateFlowDiagram(section: { name: string; content: string; type: string }): string {
  const steps: string[] = []
  const lines = section.content.split('\n').filter(l => l.trim())
  
  lines.forEach((line, idx) => {
    if (line.length > 10 && !line.match(/^[A-Z\s]+:$/)) {
      const cleaned = line.replace(/^[-•*\d.\s]+/, '').trim()
      if (cleaned) {
        steps.push(cleaned.substring(0, 80))
      }
    }
  })
  
  let diagram = 'flowchart TD\n'
  steps.forEach((step, idx) => {
    const nodeId = `N${idx}`
    const nextId = `N${idx + 1}`
    diagram += `    ${nodeId}["${step.replace(/"/g, "'")}"]` + '\n'
    if (idx < steps.length - 1) {
      diagram += `    ${nodeId} --> ${nextId}\n`
    }
  })
  
  return diagram
}

// Generate Mermaid diagram comparing current vs future state
function generateStateComparison(currentState: string, futureState: string): string {
  const currentLines = currentState.split('\n').filter(l => l.trim() && l.length > 15).slice(0, 5)
  const futureLines = futureState.split('\n').filter(l => l.trim() && l.length > 15).slice(0, 5)
  
  let diagram = 'flowchart LR\n'
  diagram += '    subgraph Current["📊 Current State"]\n'
  currentLines.forEach((line, idx) => {
    const cleaned = line.replace(/^[-•*\d.\s]+/, '').trim().substring(0, 60)
    diagram += `        C${idx}["${cleaned.replace(/"/g, "'")}"]` + '\n'
  })
  diagram += '    end\n\n'
  
  diagram += '    subgraph Future["✨ Future State"]\n'
  futureLines.forEach((line, idx) => {
    const cleaned = line.replace(/^[-•*\d.\s]+/, '').trim().substring(0, 60)
    diagram += `        F${idx}["${cleaned.replace(/"/g, "'")}"]` + '\n'
  })
  diagram += '    end\n\n'
  
  diagram += '    Current -.Transform.-> Future\n'
  diagram += '    style Current fill:#ff6b7a20,stroke:#ff6b7a,stroke-width:2px\n'
  diagram += '    style Future fill:#4dd4ac20,stroke:#4dd4ac,stroke-width:2px\n'
  
  return diagram
}

// Generate functional UI based on requirements
function generateFunctionalScreens(requirements: Requirement[], title: string): Screen[] {
  const screens: Screen[] = []
  
  // Group requirements by entity
  const entitiesByAction: { [entity: string]: Requirement[] } = {}
  requirements.forEach(req => {
    if (!entitiesByAction[req.entity]) {
      entitiesByAction[req.entity] = []
    }
    entitiesByAction[req.entity].push(req)
  })
  
  // Dashboard screen with Royalty Studio header
  const dashboardComponents: UIComponent[] = [
    {
      id: 'title',
      type: 'text',
      content: title,
      style: {
        fontSize: '2rem',
        fontWeight: '700',
        margin: '32px 20px 8px 20px',
        color: '#ffffff',
        letterSpacing: '-0.02em'
      }
    },
    {
      id: 'subtitle',
      type: 'text',
      content: 'Interactive Prototype - Explore the features below',
      style: {
        fontSize: '0.875rem',
        margin: '0 20px 32px 20px',
        color: 'rgba(255, 255, 255, 0.5)',
        fontWeight: '400'
      }
    }
  ]
  
  // Add feature cards for each entity with Royalty Studio styling
  Object.keys(entitiesByAction).forEach((entity, entityIdx) => {
    const reqs = entitiesByAction[entity]
    const actions = reqs.map(r => r.action).filter((v, i, a) => a.indexOf(v) === i)
    
    // Get Royalty Studio styling based on entity type and index
    const styling = getRoyaltyStudioStyling(entity, entityIdx)
    
    dashboardComponents.push({
      id: `card-${entity}`,
      type: 'card',
      content: `INTERACTIVE_CARD:${entity}:${actions.join(',')}`,
      style: {
        margin: '20px',
        padding: '24px',
        borderRadius: '12px',
        cursor: 'pointer'
      },
      props: {
        title: styling.title,
        icon: styling.icon,
        gradient: styling.gradient,
        borderColor: styling.borderColor,
        iconColor: styling.iconColor,
        initialCount: styling.initialCount,
        subtext: styling.subtext,
        trend: styling.trend
      },
      action: {
        type: 'navigate',
        target: entity
      }
    })
  })
  
  screens.push({
    id: 'dashboard',
    name: 'Dashboard',
    description: 'Main control center',
    components: dashboardComponents
  })
  
  // Generate screens for each entity
  Object.entries(entitiesByAction).forEach(([entity, reqs]) => {
    const components: UIComponent[] = [
      {
        id: 'header',
        type: 'text',
        content: `${entity.charAt(0).toUpperCase() + entity.slice(1)} Management`,
        style: {
          fontSize: '28px',
          fontWeight: 'bold',
          margin: '30px 20px 20px 20px',
          color: '#ffffff'
        }
      }
    ]
    
    // Detect what features to add based on requirements
    const hasCreate = reqs.some(r => r.action === 'create')
    const hasView = reqs.some(r => r.action === 'view')
    const hasFilter = reqs.some(r => r.action === 'filter')
    const hasSearch = reqs.some(r => r.action === 'search')
    const hasCalculate = reqs.some(r => r.action === 'calculate')
    const hasUpload = reqs.some(r => r.action === 'upload')
    
    // Add search/filter if needed
    if (hasSearch || hasFilter) {
      components.push({
        id: 'search-filter',
        type: 'input',
        content: `FUNCTIONAL_SEARCH:${entity}`,
        style: {
          margin: '20px',
          padding: '12px',
          background: '#1a1a1a',
          border: '1px solid #2a2a2a',
          borderRadius: '8px',
          color: '#ffffff',
          width: 'calc(100% - 40px)'
        }
      })
    }
    
    // Add create button if needed
    if (hasCreate) {
      components.push({
        id: 'create-btn',
        type: 'button',
        content: `FUNCTIONAL_CREATE:${entity}`,
        style: {
          margin: '20px',
          padding: '12px 24px',
          background: 'linear-gradient(135deg, #5DADE2 0%, #4A9BCF 100%)',
          color: '#000000',
          borderRadius: '8px',
          fontWeight: '600',
          cursor: 'pointer',
          border: 'none'
        }
      })
    }
    
    // Add data table/list if viewing
    if (hasView) {
      components.push({
        id: 'data-table',
        type: 'list',
        content: `FUNCTIONAL_TABLE:${entity}`,
        style: {
          margin: '20px',
          padding: '20px',
          background: '#1a1a1a',
          border: '1px solid #2a2a2a',
          borderRadius: '12px'
        }
      })
    }
    
    // Add calculator if needed
    if (hasCalculate) {
      components.push({
        id: 'calculator',
        type: 'card',
        content: `FUNCTIONAL_CALCULATOR:${entity}`,
        style: {
          margin: '20px',
          padding: '24px',
          background: '#1a1a1a',
          border: '1px solid rgba(139, 123, 232, 0.3)',
          borderRadius: '12px'
        }
      })
    }
    
    // Add upload if needed
    if (hasUpload) {
      components.push({
        id: 'upload',
        type: 'card',
        content: `FUNCTIONAL_UPLOAD:${entity}`,
        style: {
          margin: '20px',
          padding: '24px',
          background: '#1a1a1a',
          border: '2px dashed #5DADE2',
          borderRadius: '12px',
          textAlign: 'center'
        }
      })
    }
    
    // Back button
    components.push({
      id: 'back-btn',
      type: 'button',
      content: 'Back to Dashboard',
      style: {
        margin: '20px',
        padding: '12px 24px',
        background: 'transparent',
        color: '#5DADE2',
        border: '1px solid #5DADE2',
        borderRadius: '8px',
        cursor: 'pointer'
      },
      action: {
        type: 'navigate',
        target: 'Dashboard'
      }
    })
    
    screens.push({
      id: `screen-${entity}`,
      name: entity.charAt(0).toUpperCase() + entity.slice(1),
      description: reqs.map(r => r.text).join('; '),
      components
    })
  })
  
  return screens
}

// Generate interactive screens from parsed document
export function generateInteractiveScreens(parsed: ParsedDoc): Screen[] {
  const screens: Screen[] = []
  
  // Priority 1: If we have requirements, generate functional prototypes
  if (parsed.requirements.length > 0) {
    return generateFunctionalScreens(parsed.requirements, parsed.title)
  }
  
  // Priority 2: If we have current/future state, create flow diagram screens
  if (parsed.hasCurrentState || parsed.hasFutureState) {
    const currentSection = parsed.sections.find(s => s.type === 'current-state')
    const futureSection = parsed.sections.find(s => s.type === 'future-state')
    
    // Overview screen with comparison diagram
    if (currentSection && futureSection) {
      const comparisonDiagram = generateStateComparison(currentSection.content, futureSection.content)
      
      screens.push({
        id: 'overview',
        name: 'Overview',
        description: 'Current vs Future State Comparison',
        components: [
          {
            id: 'title',
            type: 'text',
            content: parsed.title,
            style: {
              fontSize: '32px',
              fontWeight: 'bold',
              textAlign: 'center',
              margin: '40px 20px 20px 20px',
              color: '#ffffff'
            }
          },
          {
            id: 'subtitle',
            type: 'text',
            content: 'State Comparison & Transformation Journey',
            style: {
              fontSize: '18px',
              textAlign: 'center',
              margin: '0 20px 40px 20px',
              color: '#b0b0b0'
            }
          }
        ]
      })
      
      // Store the mermaid diagram in a special way
      screens[0].components.push({
        id: 'mermaid-diagram',
        type: 'text',
        content: `MERMAID:${comparisonDiagram}`,
        style: {
          display: 'block',
          margin: '20px',
          padding: '20px',
          background: 'rgba(26, 26, 26, 0.8)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }
      })
    }
    
    // Current State detail screen
    if (currentSection) {
      const currentDiagram = generateFlowDiagram(currentSection)
      
      screens.push({
        id: 'current-state',
        name: 'Current State',
        description: 'How things work today',
        components: [
          {
            id: 'title',
            type: 'text',
            content: '📊 Current State',
            style: {
              fontSize: '28px',
              fontWeight: 'bold',
              margin: '30px 20px 20px 20px',
              color: '#ff6b7a'
            }
          },
          {
            id: 'mermaid-diagram',
            type: 'text',
            content: `MERMAID:${currentDiagram}`,
            style: {
              display: 'block',
              margin: '20px',
              padding: '20px',
              background: 'rgba(26, 26, 26, 0.8)',
              borderRadius: '12px',
              border: '1px solid rgba(255, 107, 122, 0.2)'
            }
          }
        ]
      })
    }
    
    // Future State detail screen  
    if (futureSection) {
      const futureDiagram = generateFlowDiagram(futureSection)
      
      screens.push({
        id: 'future-state',
        name: 'Future State',
        description: 'The desired outcome',
        components: [
          {
            id: 'title',
            type: 'text',
            content: '✨ Future State Vision',
            style: {
              fontSize: '28px',
              fontWeight: 'bold',
              margin: '30px 20px 20px 20px',
              color: '#4dd4ac'
            }
          },
          {
            id: 'mermaid-diagram',
            type: 'text',
            content: `MERMAID:${futureDiagram}`,
            style: {
              display: 'block',
              margin: '20px',
              padding: '20px',
              background: 'rgba(26, 26, 26, 0.8)',
              borderRadius: '12px',
              border: '1px solid rgba(77, 212, 172, 0.2)'
            }
          }
        ]
      })
    }
    
    // Phases screens
    parsed.sections.filter(s => s.type === 'phase').forEach((phaseSection, idx) => {
      const phaseDiagram = generateFlowDiagram(phaseSection)
      
      screens.push({
        id: `phase-${idx}`,
        name: phaseSection.name,
        description: `Implementation phase ${idx + 1}`,
        components: [
          {
            id: 'title',
            type: 'text',
            content: phaseSection.name,
            style: {
              fontSize: '28px',
              fontWeight: 'bold',
              margin: '30px 20px 20px 20px',
              color: '#8b7be8'
            }
          },
          {
            id: 'mermaid-diagram',
            type: 'text',
            content: `MERMAID:${phaseDiagram}`,
            style: {
              display: 'block',
              margin: '20px',
              padding: '20px',
              background: 'rgba(26, 26, 26, 0.8)',
              borderRadius: '12px',
              border: '1px solid rgba(139, 123, 232, 0.2)'
            }
          }
        ]
      })
    })
    
    return screens
  }
  
  // Fall back to interactive app if no state sections
  // 1. Dashboard/Home Screen
  screens.push({
    id: 'home',
    name: 'Dashboard',
    description: 'Main overview and navigation',
    components: [
      // Header
      {
        id: 'header',
        type: 'navbar',
        content: parsed.title,
        style: {
          background: 'linear-gradient(135deg, #5DADE2 0%, #4A9BCF 100%)',
          padding: '20px',
          color: 'white',
          fontSize: '24px',
          fontWeight: 'bold',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }
      },
      // Hero Section
      {
        id: 'hero',
        type: 'text',
        content: 'Welcome to ' + parsed.title,
        style: {
          fontSize: '32px',
          fontWeight: 'bold',
          textAlign: 'center',
          margin: '40px 0 20px 0',
          color: '#ffffff'
        }
      },
      // Feature Grid
      ...parsed.features.slice(0, 6).map((feature, idx) => ({
        id: `feature-${idx}`,
        type: 'card' as const,
        content: feature,
        style: {
          padding: '20px',
          margin: '10px',
          borderRadius: '12px',
          background: 'rgba(93, 173, 226, 0.1)',
          border: '1px solid rgba(93, 173, 226, 0.3)',
          cursor: 'pointer',
          transition: 'all 0.3s',
          color: '#ffffff'
        },
        action: {
          type: 'navigate' as const,
          target: `feature-${idx}`
        }
      }))
    ]
  })
  
  // 2. Generate a screen for each feature
  parsed.features.slice(0, 6).forEach((feature, idx) => {
    screens.push({
      id: `feature-${idx}`,
      name: feature.substring(0, 30) + (feature.length > 30 ? '...' : ''),
      description: feature,
      components: [
        {
          id: 'back-nav',
          type: 'button',
          content: '← Back to Dashboard',
          style: {
            margin: '20px',
            padding: '10px 20px',
            background: 'transparent',
            border: '1px solid #5DADE2',
            borderRadius: '8px',
            color: '#5DADE2',
            cursor: 'pointer',
            fontSize: '14px'
          },
          action: {
            type: 'navigate',
            target: 'home'
          }
        },
        {
          id: 'title',
          type: 'text',
          content: feature,
          style: {
            fontSize: '28px',
            fontWeight: 'bold',
            margin: '20px',
            color: '#ffffff'
          }
        },
        {
          id: 'content',
          type: 'card',
          content: parsed.sections.find(s => s.content.includes(feature.split(' ')[0]))?.content || 'Feature details and implementation...',
          style: {
            margin: '20px',
            padding: '30px',
            background: 'rgba(26, 26, 26, 0.8)',
            borderRadius: '12px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            lineHeight: '1.6',
            color: '#b0b0b0'
          }
        },
        // Action buttons
        {
          id: 'action-1',
          type: 'button',
          content: 'View Details',
          style: {
            margin: '20px',
            padding: '12px 24px',
            background: 'linear-gradient(135deg, #5DADE2 0%, #4A9BCF 100%)',
            border: 'none',
            borderRadius: '8px',
            color: '#000',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: '600'
          }
        },
        {
          id: 'action-2',
          type: 'button',
          content: 'Start Using',
          style: {
            margin: '20px',
            padding: '12px 24px',
            background: 'transparent',
            border: '1px solid #5DADE2',
            borderRadius: '8px',
            color: '#5DADE2',
            cursor: 'pointer',
            fontSize: '16px'
          }
        }
      ]
    })
  })
  
  // 3. User Flows Screen
  if (parsed.flows.length > 0) {
    screens.push({
      id: 'flows',
      name: 'User Flows',
      description: 'How users interact with the system',
      components: [
        {
          id: 'back-nav',
          type: 'button',
          content: '← Back to Dashboard',
          style: {
            margin: '20px',
            padding: '10px 20px',
            background: 'transparent',
            border: '1px solid #5DADE2',
            borderRadius: '8px',
            color: '#5DADE2',
            cursor: 'pointer'
          },
          action: {
            type: 'navigate',
            target: 'home'
          }
        },
        {
          id: 'title',
          type: 'text',
          content: 'User Journey',
          style: {
            fontSize: '28px',
            fontWeight: 'bold',
            margin: '20px',
            color: '#ffffff'
          }
        },
        ...parsed.flows.map((flow, idx) => ({
          id: `flow-${idx}`,
          type: 'list' as const,
          content: flow,
          style: {
            padding: '15px 20px',
            margin: '10px 20px',
            background: 'rgba(93, 173, 226, 0.05)',
            borderLeft: '4px solid #5DADE2',
            borderRadius: '4px',
            color: '#e0e0e0'
          }
        }))
      ]
    })
  }
  
  // 4. Settings/Config Screen
  screens.push({
    id: 'settings',
    name: 'Settings',
    description: 'Configuration and preferences',
    components: [
      {
        id: 'back-nav',
        type: 'button',
        content: '← Back to Dashboard',
        style: {
          margin: '20px',
          padding: '10px 20px',
          background: 'transparent',
          border: '1px solid #5DADE2',
          borderRadius: '8px',
          color: '#5DADE2',
          cursor: 'pointer'
        },
        action: {
          type: 'navigate',
          target: 'home'
        }
      },
      {
        id: 'title',
        type: 'text',
        content: 'Settings',
        style: {
          fontSize: '28px',
          fontWeight: 'bold',
          margin: '20px',
          color: '#ffffff'
        }
      },
      {
        id: 'form',
        type: 'form',
        content: 'Configuration Form',
        style: {
          margin: '20px',
          padding: '30px',
          background: 'rgba(26, 26, 26, 0.8)',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.1)'
        }
      },
      {
        id: 'input-name',
        type: 'input',
        content: 'Project Name',
        props: {
          placeholder: 'Enter project name',
          type: 'text'
        },
        style: {
          width: 'calc(100% - 40px)',
          padding: '12px',
          margin: '10px 20px',
          background: '#0F0F0F',
          border: '1px solid #2A2A2A',
          borderRadius: '8px',
          color: '#ffffff',
          fontSize: '14px'
        }
      },
      {
        id: 'input-email',
        type: 'input',
        content: 'Email',
        props: {
          placeholder: 'your@email.com',
          type: 'email'
        },
        style: {
          width: 'calc(100% - 40px)',
          padding: '12px',
          margin: '10px 20px',
          background: '#0F0F0F',
          border: '1px solid #2A2A2A',
          borderRadius: '8px',
          color: '#ffffff',
          fontSize: '14px'
        }
      },
      {
        id: 'save-btn',
        type: 'button',
        content: 'Save Settings',
        style: {
          margin: '20px',
          padding: '12px 32px',
          background: 'linear-gradient(135deg, #5DADE2 0%, #4A9BCF 100%)',
          border: 'none',
          borderRadius: '8px',
          color: '#000',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: '600'
        },
        action: {
          type: 'submit',
          target: 'form'
        }
      }
    ]
  })
  
  // Add navigation to home screen
  const homeScreen = screens.find(s => s.id === 'home')
  if (homeScreen) {
    homeScreen.components.push(
      {
        id: 'nav-flows',
        type: 'button',
        content: 'View User Flows →',
        style: {
          margin: '20px auto',
          padding: '12px 24px',
          background: 'transparent',
          border: '1px solid #8B7BE8',
          borderRadius: '8px',
          color: '#8B7BE8',
          cursor: 'pointer',
          display: 'block',
          maxWidth: '200px'
        },
        action: {
          type: 'navigate',
          target: 'flows'
        }
      },
      {
        id: 'nav-settings',
        type: 'button',
        content: '⚙️ Settings',
        style: {
          margin: '10px auto',
          padding: '12px 24px',
          background: 'transparent',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          borderRadius: '8px',
          color: '#b0b0b0',
          cursor: 'pointer',
          display: 'block',
          maxWidth: '200px'
        },
        action: {
          type: 'navigate',
          target: 'settings'
        }
      }
    )
  }
  
  return screens
}

