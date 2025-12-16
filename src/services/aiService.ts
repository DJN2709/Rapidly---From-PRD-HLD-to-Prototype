import { Prototype, Screen, UIComponent } from '../store/prototypeStore'
import { runRapidly } from './rapidly'
import { parseDocumentStructure, generateInteractiveScreens } from './prototypeGenerator'
import { MultiAgentPipeline, type PipelineState } from './multiAgentPipeline'

// Check if OpenAI API key is configured
const hasApiKey = () => !!import.meta.env.VITE_OPENAI_API_KEY

// Check if multi-agent mode is enabled
const useMultiAgent = () => {
  const enabled = import.meta.env.VITE_USE_MULTI_AGENT === 'true'
  return enabled && hasApiKey()
}

interface ParsedRequirements {
  projectName: string
  description: string
  features: string[]
  userFlows: string[]
  screens: string[]
}

function parseRequirements(documentText: string): ParsedRequirements {
  // Simple parsing logic - in production, use AI for better results
  const lines = documentText.split('\n').filter(line => line.trim())
  
  const projectName = lines[0]?.trim() || 'New Project'
  const description = lines.slice(0, 3).join(' ').substring(0, 200)
  
  // Extract features (look for bullet points, numbers, or "feature" keyword)
  const features: string[] = []
  const userFlows: string[] = []
  const screens: string[] = []
  
  lines.forEach(line => {
    const lower = line.toLowerCase()
    if (lower.includes('feature') || lower.match(/^[\d\-\*•]/)) {
      features.push(line.replace(/^[\d\-\*•.\s]+/, '').trim())
    }
    if (lower.includes('user can') || lower.includes('user should') || lower.includes('flow')) {
      userFlows.push(line.trim())
    }
    if (lower.includes('screen') || lower.includes('page') || lower.includes('view')) {
      screens.push(line.trim())
    }
  })

  return {
    projectName,
    description,
    features: features.length > 0 ? features : ['Dashboard', 'User Profile', 'Settings'],
    userFlows: userFlows.length > 0 ? userFlows : ['User can view dashboard', 'User can edit profile'],
    screens: screens.length > 0 ? screens : ['Home Screen', 'Detail Screen']
  }
}

function generateUIComponents(screenName: string, requirements: ParsedRequirements): UIComponent[] {
  const components: UIComponent[] = []
  
  // Generate navbar for all screens
  components.push({
    id: `navbar-${Date.now()}`,
    type: 'navbar',
    content: requirements.projectName,
    style: {
      backgroundColor: '#0284c7',
      color: 'white',
      padding: '16px'
    }
  })

  // Generate screen-specific components based on screen name
  if (screenName.toLowerCase().includes('home') || screenName.toLowerCase().includes('dashboard')) {
    // Hero section
    components.push({
      id: `hero-${Date.now()}`,
      type: 'text',
      content: `Welcome to ${requirements.projectName}`,
      style: {
        fontSize: '32px',
        fontWeight: 'bold',
        textAlign: 'center',
        margin: '40px 0'
      }
    })
    
    components.push({
      id: `desc-${Date.now()}`,
      type: 'text',
      content: requirements.description,
      style: {
        fontSize: '18px',
        textAlign: 'center',
        color: '#666',
        margin: '20px 0'
      }
    })

    // Feature cards
    requirements.features.slice(0, 3).forEach((feature, idx) => {
      components.push({
        id: `card-${idx}-${Date.now()}`,
        type: 'card',
        content: feature,
        style: {
          padding: '24px',
          margin: '16px',
          borderRadius: '12px',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }
      })
    })

    // CTA Button
    components.push({
      id: `cta-${Date.now()}`,
      type: 'button',
      content: 'Get Started',
      style: {
        backgroundColor: '#0284c7',
        color: 'white',
        padding: '12px 32px',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '600',
        margin: '20px auto',
        display: 'block'
      },
      action: {
        type: 'navigate',
        target: 'detail'
      }
    })
  } else if (screenName.toLowerCase().includes('detail') || screenName.toLowerCase().includes('profile')) {
    // Detail view components
    components.push({
      id: `title-${Date.now()}`,
      type: 'text',
      content: screenName,
      style: {
        fontSize: '28px',
        fontWeight: 'bold',
        margin: '20px'
      }
    })

    components.push({
      id: `image-${Date.now()}`,
      type: 'image',
      content: 'https://via.placeholder.com/400x300',
      style: {
        width: '100%',
        maxWidth: '400px',
        margin: '20px auto',
        display: 'block',
        borderRadius: '8px'
      }
    })

    // List of features or details
    requirements.userFlows.slice(0, 4).forEach((flow, idx) => {
      components.push({
        id: `list-${idx}-${Date.now()}`,
        type: 'list',
        content: flow,
        style: {
          padding: '12px 20px',
          margin: '8px 20px',
          borderLeft: '4px solid #0284c7'
        }
      })
    })

    // Form inputs
    components.push({
      id: `input-name-${Date.now()}`,
      type: 'input',
      content: 'Enter your name',
      props: {
        placeholder: 'Name',
        type: 'text'
      },
      style: {
        width: '100%',
        maxWidth: '400px',
        padding: '12px',
        margin: '10px 20px',
        borderRadius: '6px',
        border: '1px solid #ccc'
      }
    })

    components.push({
      id: `input-email-${Date.now()}`,
      type: 'input',
      content: 'Enter your email',
      props: {
        placeholder: 'Email',
        type: 'email'
      },
      style: {
        width: '100%',
        maxWidth: '400px',
        padding: '12px',
        margin: '10px 20px',
        borderRadius: '6px',
        border: '1px solid #ccc'
      }
    })

    // Submit button
    components.push({
      id: `submit-${Date.now()}`,
      type: 'button',
      content: 'Submit',
      style: {
        backgroundColor: '#10b981',
        color: 'white',
        padding: '12px 32px',
        borderRadius: '8px',
        fontSize: '16px',
        fontWeight: '600',
        margin: '20px'
      },
      action: {
        type: 'submit',
        target: 'form'
      }
    })
  } else {
    // Generic screen
    components.push({
      id: `title-${Date.now()}`,
      type: 'text',
      content: screenName,
      style: {
        fontSize: '28px',
        fontWeight: 'bold',
        margin: '20px',
        textAlign: 'center'
      }
    })

    components.push({
      id: `content-${Date.now()}`,
      type: 'text',
      content: 'This screen displays content related to: ' + screenName,
      style: {
        fontSize: '16px',
        margin: '20px',
        textAlign: 'center',
        color: '#666'
      }
    })
  }

  return components
}

// Convert pipeline output to prototype format
function convertPipelineToPrototype(
  pipelineState: PipelineState,
  fileName: string
): Prototype {
  const prototypeData = pipelineState.builder?.data
  const intelligence = pipelineState.collector?.data
  const research = pipelineState.research?.data
  
  // Build agent logs
  const agentLogs = [
    {
      agent: 'DocumentIntelligenceAgent',
      step: 'Collected and analyzed requirements',
      timestamp: pipelineState.collector?.metadata.timestamp || '',
      confidence: pipelineState.collector?.metadata.confidence || 0
    },
    {
      agent: 'ResearchAgent',
      step: 'Researched design patterns and solutions',
      timestamp: pipelineState.research?.metadata.timestamp || '',
      confidence: pipelineState.research?.metadata.confidence || 0
    },
    {
      agent: 'BuilderAgent',
      step: 'Built interactive prototype',
      timestamp: pipelineState.builder?.metadata.timestamp || '',
      confidence: pipelineState.builder?.metadata.confidence || 0
    },
    ...pipelineState.critiques.map(c => ({
      agent: 'CritiqueAgent',
      step: `Loop ${c.loop}: Score ${c.score}/100`,
      timestamp: new Date().toISOString(),
      confidence: c.score / 100
    }))
  ]
  
  const finalScore = pipelineState.critiques[pipelineState.critiques.length - 1]?.score || 0
  
  // Parse the document structure for generating interactive screens
  const parsed = parseDocumentStructure(`
Title: ${intelligence?.goals?.[0] || 'Generated Prototype'}

Requirements:
${intelligence?.functionalRequirements?.map(r => `- ${r}`).join('\n') || ''}

Features:
${intelligence?.goals?.map(g => `- ${g}`).join('\n') || ''}
`)
  
  const screens = generateInteractiveScreens(parsed)
  
  return {
    id: `proto-${Date.now()}`,
    name: intelligence?.goals?.[0] || 'AI-Generated Prototype',
    description: `Multi-agent prototype (Score: ${finalScore}/100) - ${pipelineState.critiques.length} critique loops`,
    sourceDocument: fileName,
    screens,
    createdAt: new Date(),
    status: 'ready',
    pipelineState: {
      documentIntelligence: intelligence,
      researchFindings: research,
      critiques: pipelineState.critiques,
      finalScore,
      agentLogs
    }
  }
}

export async function generatePrototypeFromDocument(
  documentText: string,
  fileName: string
): Promise<Prototype> {
  // Check if multi-agent mode is enabled
  if (useMultiAgent()) {
    try {
      console.log('🤖 Using Multi-Agent Pipeline...')
      const pipeline = new MultiAgentPipeline(import.meta.env.VITE_OPENAI_API_KEY)
      const pipelineState = await pipeline.execute(documentText)
      
      return convertPipelineToPrototype(pipelineState, fileName)
    } catch (error) {
      console.error('Multi-agent pipeline error:', error)
      // Fall back to single-agent mode
    }
  }
  
  // Check if API key is configured (single-agent mode)
  if (hasApiKey()) {
    try {
      // Use Rapidly AI engine
      const result = await runRapidly(documentText, { enableToT: true })
      
      // Use the new interactive prototype generator for screens
      const parsed = parseDocumentStructure(documentText)
      const interactiveScreens = generateInteractiveScreens(parsed)

      // If Mermaid diagram is generated, add it as the first screen
      if (result.mermaid) {
        interactiveScreens.unshift({
          id: 'screen-diagram',
          name: result.title || 'System Diagram',
          description: `${result.diagramType} diagram generated with ${(result.confidence * 100).toFixed(0)}% confidence`,
          components: [{
            id: 'mermaid-diagram',
            type: 'mermaid',
            content: result.mermaid,
            style: {}
          }]
        })
      }

      const prototype: Prototype = {
        id: `proto-${Date.now()}`,
        name: parsed.title || 'Generated Visualization',
        description: parsed.description || `Interactive prototype with ${interactiveScreens.length} screens`,
        sourceDocument: fileName,
        screens: interactiveScreens,
        createdAt: new Date(),
        status: 'ready',
        // Rapidly outputs
        mermaidDiagram: result.mermaid,
        diagramType: result.diagramType,
        confidence: result.confidence,
        route: result.route,
        notes: result.notes,
        issues: result.issues,
      }

      return prototype
    } catch (error) {
      console.error('Rapidly AI error:', error)
      // Fall back to mock if AI fails
      return generateMockPrototype(documentText, fileName)
    }
  } else {
    // Use mock implementation if no API key
    return generateMockPrototype(documentText, fileName)
  }
}

// Mock implementation for when API key is not configured
function generateMockPrototype(documentText: string, fileName: string): Prototype {
  // Use the new interactive prototype generator
  const parsed = parseDocumentStructure(documentText)
  const screens = generateInteractiveScreens(parsed)

  const prototype: Prototype = {
    id: `proto-${Date.now()}`,
    name: parsed.title,
    description: `Interactive prototype with ${screens.length} screens`,
    sourceDocument: fileName,
    screens,
    createdAt: new Date(),
    status: 'ready'
  }

  return prototype
}

// Future: Integrate with OpenAI API
export async function generatePrototypeWithOpenAI(
  documentText: string,
  fileName: string,
  apiKey: string
): Promise<Prototype> {
  // This would use OpenAI API to generate more sophisticated prototypes
  // For now, fall back to mock implementation
  return generatePrototypeFromDocument(documentText, fileName)
}

