// Multi-Agent Sequential Pipeline for PRD → Prototype
// Architecture: Collector → Research → Builder → Critique (3 loops)

import OpenAI from 'openai'

// ============================================================================
// Types & Interfaces
// ============================================================================

interface AgentMetadata {
  source: string
  confidence: number
  dependencies: string[]
  timestamp: string
}

interface AgentOutput<T = any> {
  data: T
  metadata: AgentMetadata
  reasoning: string
}

interface DocumentIntelligence {
  goals: string[]
  userProblems: string[]
  successMetrics: string[]
  constraints: string[]
  designPrinciples: string[]
  technicalRequirements: string[]
  edgeCases: string[]
  functionalRequirements: string[]
}

interface ResearchFindings {
  designPatterns: Array<{
    name: string
    description: string
    reasoning: string
    examples: string[]
  }>
  uiComponents: Array<{
    component: string
    usage: string
    reasoning: string
  }>
  backendPatterns: Array<{
    pattern: string
    description: string
    reasoning: string
  }>
  frameworks: Array<{
    name: string
    purpose: string
    reasoning: string
  }>
}

interface PrototypeOutput {
  components: any[]
  screens: any[]
  flows: any[]
  implementationDecisions: string[]
}

interface CritiqueResult {
  loop: number
  issues: Array<{
    severity: 'major' | 'minor'
    category: string
    description: string
    suggestion: string
  }>
  improvements: string[]
  score: number // 0-100
  approved: boolean
}

interface PipelineState {
  collector: AgentOutput<DocumentIntelligence> | null
  research: AgentOutput<ResearchFindings> | null
  builder: AgentOutput<PrototypeOutput> | null
  critiques: CritiqueResult[]
  ragMemory: Map<string, any>
}

// ============================================================================
// RAG Memory System
// ============================================================================

class RAGMemory {
  private memory: Map<string, any> = new Map()
  private embeddings: Map<string, number[]> = new Map()
  
  store(key: string, value: any, metadata?: any): void {
    this.memory.set(key, { value, metadata, timestamp: new Date().toISOString() })
  }
  
  retrieve(key: string): any {
    const entry = this.memory.get(key)
    return entry?.value
  }
  
  search(query: string): any[] {
    // Simple keyword-based search (in production, use vector embeddings)
    const results: any[] = []
    const queryLower = query.toLowerCase()
    
    for (const [key, entry] of this.memory.entries()) {
      if (key.toLowerCase().includes(queryLower) || 
          JSON.stringify(entry.value).toLowerCase().includes(queryLower)) {
        results.push({ key, ...entry })
      }
    }
    
    return results
  }
  
  getAll(): Map<string, any> {
    return this.memory
  }
  
  clear(): void {
    this.memory.clear()
    this.embeddings.clear()
  }
}

// ============================================================================
// Agent 1: Document Intelligence Agent (Collector)
// ============================================================================

class DocumentIntelligenceAgent {
  private openai: OpenAI
  private ragMemory: RAGMemory
  
  constructor(openai: OpenAI, ragMemory: RAGMemory) {
    this.openai = openai
    this.ragMemory = ragMemory
  }
  
  async collect(documentText: string): Promise<AgentOutput<DocumentIntelligence>> {
    const systemPrompt = `You are a Document Intelligence Agent. Your role is to parse and synthesize key insights from product documents (PRD, HLD, RFC, design briefs).

Extract and structure:
1. Product goals and objectives
2. User problems being solved
3. Success metrics
4. Constraints (technical, business, timeline)
5. Design principles
6. Technical requirements
7. Edge cases to consider
8. Functional requirements

Return a JSON object with these fields. Be thorough and specific.`

    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Analyze this document and extract structured insights:\n\n${documentText}` }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
    })
    
    const intelligence = JSON.parse(completion.choices[0].message.content || '{}')
    
    // Store in RAG memory
    this.ragMemory.store('document_intelligence', intelligence)
    this.ragMemory.store('raw_document', documentText)
    
    return {
      data: intelligence,
      metadata: {
        source: 'DocumentIntelligenceAgent',
        confidence: 0.9,
        dependencies: [],
        timestamp: new Date().toISOString()
      },
      reasoning: 'Extracted and structured key insights from product documents'
    }
  }
}

// ============================================================================
// Agent 2: Research Agent (System & Design Scout)
// ============================================================================

class ResearchAgent {
  private openai: OpenAI
  private ragMemory: RAGMemory
  
  constructor(openai: OpenAI, ragMemory: RAGMemory) {
    this.openai = openai
    this.ragMemory = ragMemory
  }
  
  async research(intelligence: DocumentIntelligence): Promise<AgentOutput<ResearchFindings>> {
    const systemPrompt = `You are a Research Agent specializing in system design and UI/UX patterns. Your role is to identify existing products, UI patterns, workflows, and backend patterns that match the given requirements.

Provide:
1. Design patterns that fit the use case
2. UI components and their usage
3. Backend architectural patterns
4. Recommended frameworks and tools

For each suggestion, explain WHY it fits the requirements. Reference real-world examples when possible.

Return structured JSON with designPatterns, uiComponents, backendPatterns, and frameworks arrays.`

    const intelligenceSummary = `
Goals: ${intelligence.goals?.join(', ')}
User Problems: ${intelligence.userProblems?.join(', ')}
Requirements: ${intelligence.functionalRequirements?.join(', ')}
Technical: ${intelligence.technicalRequirements?.join(', ')}
`
    
    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Based on these requirements, research and recommend relevant patterns and solutions:\n\n${intelligenceSummary}` }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.5,
    })
    
    const findings = JSON.parse(completion.choices[0].message.content || '{}')
    
    // Store in RAG memory
    this.ragMemory.store('research_findings', findings)
    
    return {
      data: findings,
      metadata: {
        source: 'ResearchAgent',
        confidence: 0.85,
        dependencies: ['DocumentIntelligenceAgent'],
        timestamp: new Date().toISOString()
      },
      reasoning: 'Identified relevant design patterns, UI components, and architectural approaches based on requirements'
    }
  }
}

// ============================================================================
// Agent 3: Builder Agent (Prototype Developer)
// ============================================================================

class BuilderAgent {
  private openai: OpenAI
  private ragMemory: RAGMemory
  
  constructor(openai: OpenAI, ragMemory: RAGMemory) {
    this.openai = openai
    this.ragMemory = ragMemory
  }
  
  async build(
    intelligence: DocumentIntelligence, 
    research: ResearchFindings
  ): Promise<AgentOutput<PrototypeOutput>> {
    const systemPrompt = `You are a Builder Agent responsible for creating functional prototypes. Based on the product requirements and research findings, generate a complete prototype specification.

Create:
1. Screen definitions with components
2. User flows and navigation
3. Interactive components with actions
4. Implementation decisions and rationale

Return JSON with: screens (array), flows (array), components (array), implementationDecisions (array).

Each screen should have: id, name, description, components array.
Each component should have: id, type, content, style, action.
Each flow should describe user journey steps.`

    const context = `
REQUIREMENTS:
${JSON.stringify(intelligence, null, 2)}

RESEARCH FINDINGS:
${JSON.stringify(research, null, 2)}
`
    
    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Build a complete prototype specification based on:\n\n${context}` }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.4,
    })
    
    const prototype = JSON.parse(completion.choices[0].message.content || '{}')
    
    // Store in RAG memory
    this.ragMemory.store('prototype_spec', prototype)
    
    return {
      data: prototype,
      metadata: {
        source: 'BuilderAgent',
        confidence: 0.8,
        dependencies: ['DocumentIntelligenceAgent', 'ResearchAgent'],
        timestamp: new Date().toISOString()
      },
      reasoning: 'Generated functional prototype based on requirements and research findings'
    }
  }
}

// ============================================================================
// Agent 4: Critique Agent (Evaluator)
// ============================================================================

class CritiqueAgent {
  private openai: OpenAI
  private ragMemory: RAGMemory
  private maxCycles = 3
  
  constructor(openai: OpenAI, ragMemory: RAGMemory) {
    this.openai = openai
    this.ragMemory = ragMemory
  }
  
  async critique(
    loopNumber: number,
    prototype: PrototypeOutput,
    intelligence: DocumentIntelligence
  ): Promise<CritiqueResult> {
    const loopFocus = {
      1: 'Identify major errors, inconsistencies, or missing logic. Focus on correctness and completeness.',
      2: 'Improve clarity, alignment with product intent, and overall quality. Focus on user experience.',
      3: 'Final polish and readiness check. Focus on presentation quality and edge cases.'
    }[loopNumber] || 'General review'
    
    const systemPrompt = `You are a Critique Agent evaluating prototype quality. 

CRITIQUE LOOP ${loopNumber}/3: ${loopFocus}

Evaluate:
1. Alignment with original requirements
2. Missing functionality or gaps
3. User experience issues
4. Technical concerns
5. Overall quality

Provide structured feedback as JSON:
{
  "issues": [{ "severity": "major|minor", "category": "string", "description": "string", "suggestion": "string" }],
  "improvements": ["string"],
  "score": 0-100,
  "approved": boolean
}

Be constructive. Explain reasoning for all feedback.`

    const context = `
ORIGINAL REQUIREMENTS:
${JSON.stringify(intelligence, null, 2)}

PROTOTYPE:
${JSON.stringify(prototype, null, 2)}
`
    
    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Critique this prototype (Loop ${loopNumber}):\n\n${context}` }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
    })
    
    const result = JSON.parse(completion.choices[0].message.content || '{}')
    
    // Store critique in RAG memory
    this.ragMemory.store(`critique_loop_${loopNumber}`, result)
    
    return {
      loop: loopNumber,
      ...result
    }
  }
  
  async refinePrototype(
    prototype: PrototypeOutput,
    critique: CritiqueResult
  ): Promise<PrototypeOutput> {
    const systemPrompt = `You are a Builder Agent refining a prototype based on critique feedback.

Apply the suggested improvements while maintaining the core functionality.
Return the refined prototype in the same JSON structure.`

    const context = `
CURRENT PROTOTYPE:
${JSON.stringify(prototype, null, 2)}

CRITIQUE FEEDBACK:
${JSON.stringify(critique, null, 2)}
`
    
    const completion = await this.openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: `Refine this prototype based on the critique:\n\n${context}` }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.4,
    })
    
    return JSON.parse(completion.choices[0].message.content || '{}')
  }
}

// ============================================================================
// Multi-Agent Pipeline Orchestrator
// ============================================================================

export class MultiAgentPipeline {
  private openai: OpenAI
  private ragMemory: RAGMemory
  private collectorAgent: DocumentIntelligenceAgent
  private researchAgent: ResearchAgent
  private builderAgent: BuilderAgent
  private critiqueAgent: CritiqueAgent
  
  constructor(apiKey: string) {
    this.openai = new OpenAI({ apiKey, dangerouslyAllowBrowser: true })
    this.ragMemory = new RAGMemory()
    
    this.collectorAgent = new DocumentIntelligenceAgent(this.openai, this.ragMemory)
    this.researchAgent = new ResearchAgent(this.openai, this.ragMemory)
    this.builderAgent = new BuilderAgent(this.openai, this.ragMemory)
    this.critiqueAgent = new CritiqueAgent(this.openai, this.ragMemory)
  }
  
  async execute(
    documentText: string,
    onProgress?: (step: string, data?: any) => void
  ): Promise<PipelineState> {
    const state: PipelineState = {
      collector: null,
      research: null,
      builder: null,
      critiques: [],
      ragMemory: this.ragMemory.getAll()
    }
    
    try {
      // Step 1: Document Intelligence (Collector)
      onProgress?.('Collecting and analyzing document intelligence...', { step: 1, total: 6 })
      state.collector = await this.collectorAgent.collect(documentText)
      
      // Step 2: Research (Scout)
      onProgress?.('Researching design patterns and solutions...', { step: 2, total: 6 })
      state.research = await this.researchAgent.research(state.collector.data)
      
      // Step 3: Critique Research Output
      onProgress?.('Validating research findings...', { step: 3, total: 6 })
      const researchCritique = await this.critiqueAgent.critique(
        1,
        state.research.data as any,
        state.collector.data
      )
      
      // Step 4: Build Prototype
      onProgress?.('Building initial prototype...', { step: 4, total: 6 })
      state.builder = await this.builderAgent.build(
        state.collector.data,
        state.research.data
      )
      
      // Step 5: Critique Loops (3 iterations)
      let currentPrototype = state.builder.data
      
      for (let loop = 1; loop <= 3; loop++) {
        onProgress?.(`Critique loop ${loop}/3: ${
          loop === 1 ? 'Identifying issues' : 
          loop === 2 ? 'Improving quality' : 
          'Final polish'
        }...`, { step: 4 + loop, total: 6 })
        
        const critique = await this.critiqueAgent.critique(
          loop,
          currentPrototype,
          state.collector.data
        )
        
        state.critiques.push(critique)
        
        // If not approved and not last loop, refine
        if (!critique.approved && loop < 3) {
          currentPrototype = await this.critiqueAgent.refinePrototype(
            currentPrototype,
            critique
          )
        }
        
        // If approved early, break
        if (critique.approved && critique.score >= 85) {
          break
        }
      }
      
      // Update final prototype
      if (state.builder) {
        state.builder.data = currentPrototype
      }
      
      // Step 6: Complete
      onProgress?.('Pipeline complete! Prototype ready.', { step: 6, total: 6 })
      
    } catch (error) {
      console.error('Pipeline error:', error)
      throw error
    }
    
    return state
  }
  
  getMemory(): Map<string, any> {
    return this.ragMemory.getAll()
  }
  
  clearMemory(): void {
    this.ragMemory.clear()
  }
}

// ============================================================================
// Export
// ============================================================================

export type {
  DocumentIntelligence,
  ResearchFindings,
  PrototypeOutput,
  CritiqueResult,
  PipelineState,
  AgentOutput,
  AgentMetadata
}


