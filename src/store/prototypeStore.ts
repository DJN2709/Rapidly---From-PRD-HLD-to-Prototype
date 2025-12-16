import { create } from 'zustand'

export interface Screen {
  id: string
  name: string
  description: string
  components: UIComponent[]
}

export interface UIComponent {
  id: string
  type: 'button' | 'input' | 'text' | 'image' | 'card' | 'navbar' | 'list' | 'form'
  content: string
  style?: Record<string, string>
  props?: Record<string, any>
  action?: {
    type: 'navigate' | 'submit' | 'external'
    target: string
  }
  position?: {
    x: number
    y: number
    width?: number
    height?: number
  }
}

export interface Prototype {
  id: string
  name: string
  description: string
  sourceDocument: string
  screens: Screen[]
  createdAt: Date
  status: 'generating' | 'ready' | 'error'
  // Rapidly AI outputs
  mermaidDiagram?: string
  diagramType?: string
  confidence?: number
  route?: 'auto' | 'human'
  notes?: string[]
  issues?: string[]
  // Multi-agent pipeline outputs
  pipelineState?: {
    documentIntelligence?: any
    researchFindings?: any
    critiques?: any[]
    finalScore?: number
    agentLogs?: Array<{
      agent: string
      step: string
      timestamp: string
      confidence: number
    }>
  }
}

interface PrototypeStore {
  prototypes: Prototype[]
  currentPrototype: Prototype | null
  isGenerating: boolean
  error: string | null
  
  setCurrentPrototype: (prototype: Prototype | null) => void
  addPrototype: (prototype: Prototype) => void
  updatePrototype: (id: string, updates: Partial<Prototype>) => void
  updatePrototypeScreen: (prototypeId: string, screenId: string, updates: Partial<Screen>) => void
  removeComponentFromScreen: (prototypeId: string, screenId: string, componentId: string) => void
  addComponentToScreen: (prototypeId: string, screenId: string, component: UIComponent) => void
  setIsGenerating: (isGenerating: boolean) => void
  setError: (error: string | null) => void
}

export const usePrototypeStore = create<PrototypeStore>((set) => ({
  prototypes: [],
  currentPrototype: null,
  isGenerating: false,
  error: null,
  
  setCurrentPrototype: (prototype) => set({ currentPrototype: prototype }),
  
  addPrototype: (prototype) => set((state) => ({
    prototypes: [...state.prototypes, prototype]
  })),
  
  updatePrototype: (id, updates) => set((state) => ({
    prototypes: state.prototypes.map(p => 
      p.id === id ? { ...p, ...updates } : p
    ),
    currentPrototype: state.currentPrototype?.id === id 
      ? { ...state.currentPrototype, ...updates }
      : state.currentPrototype
  })),
  
  updatePrototypeScreen: (prototypeId, screenId, updates) =>
    set((state) => ({
      prototypes: state.prototypes.map(p =>
        p.id === prototypeId
          ? {
              ...p,
              screens: p.screens.map(s =>
                s.id === screenId ? { ...s, ...updates } : s
              )
            }
          : p
      ),
      currentPrototype: state.currentPrototype?.id === prototypeId
        ? {
            ...state.currentPrototype,
            screens: state.currentPrototype.screens.map(s =>
              s.id === screenId ? { ...s, ...updates } : s
            )
          }
        : state.currentPrototype
    })),
  
  removeComponentFromScreen: (prototypeId, screenId, componentId) =>
    set((state) => ({
      prototypes: state.prototypes.map(p =>
        p.id === prototypeId
          ? {
              ...p,
              screens: p.screens.map(s =>
                s.id === screenId
                  ? {
                      ...s,
                      components: s.components.filter(c => c.id !== componentId)
                    }
                  : s
              )
            }
          : p
      ),
      currentPrototype: state.currentPrototype?.id === prototypeId
        ? {
            ...state.currentPrototype,
            screens: state.currentPrototype.screens.map(s =>
              s.id === screenId
                ? {
                    ...s,
                    components: s.components.filter(c => c.id !== componentId)
                  }
                : s
            )
          }
        : state.currentPrototype
    })),
  
  addComponentToScreen: (prototypeId, screenId, component) =>
    set((state) => ({
      prototypes: state.prototypes.map(p =>
        p.id === prototypeId
          ? {
              ...p,
              screens: p.screens.map(s =>
                s.id === screenId
                  ? {
                      ...s,
                      components: [...s.components, component]
                    }
                  : s
              )
            }
          : p
      ),
      currentPrototype: state.currentPrototype?.id === prototypeId
        ? {
            ...state.currentPrototype,
            screens: state.currentPrototype.screens.map(s =>
              s.id === screenId
                ? {
                    ...s,
                    components: [...s.components, component]
                  }
                : s
            )
          }
        : state.currentPrototype
    })),
  
  setIsGenerating: (isGenerating) => set({ isGenerating }),
  setError: (error) => set({ error }),
}))

