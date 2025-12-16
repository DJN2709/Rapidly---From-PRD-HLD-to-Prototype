# Rapidly - Technical Architecture

## System Overview

Rapidly is a single-page application (SPA) built with React and TypeScript. It uses a client-side architecture with local state management and file processing.

## Technology Stack

### Frontend Framework
- **React 18**: Component-based UI library
- **TypeScript**: Static typing for improved code quality
- **Vite**: Fast build tool and development server

### Styling & UI
- **TailwindCSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for smooth transitions
- **Lucide React**: Icon library

### Routing & State
- **React Router DOM**: Client-side routing
- **Zustand**: Lightweight state management

### File Processing
- **React Dropzone**: Drag-and-drop file uploads
- **Mammoth.js**: Word document (.docx) parsing
- **PDF.js**: PDF document parsing

## Architecture Layers

### 1. Presentation Layer (`src/pages/`, `src/components/`)

#### Pages
- **LandingPage**: Marketing and feature showcase
- **GeneratorPage**: Document upload and processing interface
- **PrototypeViewerPage**: Interactive prototype display

#### Components
- **Layout**: App shell with navigation
- **PrototypeRenderer**: Renders UI components from prototype data
- **ScreenSelector**: Screen navigation sidebar

### 2. Business Logic Layer (`src/services/`)

#### Document Parser Service
```typescript
parseDocument(file: File): Promise<string>
```
Handles extraction of text content from various file formats:
- Plain text (.txt, .md)
- Word documents (.docx) - uses Mammoth
- PDF files (.pdf) - uses PDF.js

#### AI Service
```typescript
generatePrototypeFromDocument(documentText: string, fileName: string): Promise<Prototype>
```

Processes document text and generates prototype structure:
1. **Parse Requirements**: Extract project info, features, user flows
2. **Generate Screens**: Create screen structure based on parsed data
3. **Create Components**: Generate UI components for each screen
4. **Build Prototype**: Assemble complete prototype object

### 3. State Management (`src/store/`)

#### Prototype Store (Zustand)
```typescript
interface PrototypeStore {
  prototypes: Prototype[]
  currentPrototype: Prototype | null
  isGenerating: boolean
  error: string | null
  
  setCurrentPrototype: (prototype: Prototype | null) => void
  addPrototype: (prototype: Prototype) => void
  updatePrototype: (id: string, updates: Partial<Prototype>) => void
  setIsGenerating: (isGenerating: boolean) => void
  setError: (error: string | null) => void
}
```

## Data Models

### Prototype
```typescript
interface Prototype {
  id: string
  name: string
  description: string
  sourceDocument: string
  screens: Screen[]
  createdAt: Date
  status: 'generating' | 'ready' | 'error'
}
```

### Screen
```typescript
interface Screen {
  id: string
  name: string
  description: string
  components: UIComponent[]
}
```

### UIComponent
```typescript
interface UIComponent {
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
```

## Application Flow

### 1. Document Upload Flow
```
User selects file
  → React Dropzone captures file
  → documentParser.parseDocument() extracts text
  → Text displayed in preview
  → User clicks "Generate"
```

### 2. Prototype Generation Flow
```
User clicks "Generate Prototype"
  → aiService.generatePrototypeFromDocument() processes text
  → parseRequirements() extracts structured data
  → generateUIComponents() creates components for each screen
  → Prototype object constructed
  → Stored in Zustand store
  → Navigate to viewer
```

### 3. Prototype Viewing Flow
```
Load prototype from store
  → Display first screen
  → PrototypeRenderer renders components
  → User clicks interactive elements
  → Navigate to other screens
  → Share/comment/export options available
```

## Component Rendering System

The `PrototypeRenderer` component dynamically renders UI components based on their type:

```typescript
renderComponent(component: UIComponent) {
  switch (component.type) {
    case 'navbar': return <nav>...</nav>
    case 'button': return <button onClick={handleAction}>...</button>
    case 'input': return <input type={props.type} />
    case 'text': return <div style={style}>{content}</div>
    case 'card': return <div className="card">...</div>
    // ... etc
  }
}
```

## AI Processing Algorithm

Current implementation uses rule-based parsing (mock AI):

1. **Text Analysis**
   - Split document into lines
   - Identify sections (features, flows, screens)
   - Extract key information using pattern matching

2. **Screen Generation**
   - Always create a home/dashboard screen
   - Generate additional screens based on document mentions
   - Default to common screen types if not specified

3. **Component Creation**
   - Home screens get: hero, description, feature cards, CTA
   - Detail screens get: title, image, list, form inputs, submit button
   - All screens get: navigation bar

4. **Style Application**
   - Consistent color scheme (primary blue)
   - Responsive sizing
   - Modern spacing and shadows

## Future Enhancements

### OpenAI Integration
```typescript
async function generatePrototypeWithOpenAI(
  documentText: string, 
  apiKey: string
): Promise<Prototype> {
  const response = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [
      { role: "system", content: "You are a UX designer..." },
      { role: "user", content: documentText }
    ]
  })
  // Parse AI response into prototype structure
}
```

### Backend Architecture (Future)
```
┌─────────────┐
│   React     │
│   Frontend  │
└──────┬──────┘
       │ REST API
┌──────▼──────┐
│   Node.js   │
│   Backend   │
├─────────────┤
│  - Auth     │
│  - AI API   │
│  - Storage  │
└──────┬──────┘
       │
┌──────▼──────┐
│  Database   │
│  (MongoDB)  │
└─────────────┘
```

## Performance Considerations

### Current Optimizations
- Component lazy loading with React Router
- Framer Motion animations optimized for 60fps
- Zustand for efficient state updates
- File parsing done asynchronously

### Potential Improvements
- Implement virtual scrolling for long component lists
- Add service worker for offline functionality
- Optimize bundle size with code splitting
- Cache parsed documents in IndexedDB
- Use React.memo for expensive components

## Security Notes

### Current State (Client-Side Only)
- No sensitive data storage
- File processing happens in browser
- No external API calls (mock AI)

### Production Recommendations
- Implement user authentication (JWT)
- Validate and sanitize file uploads
- Rate limit prototype generation
- Encrypt stored prototypes
- Add CORS policies for API
- Implement CSP headers

## Build & Deployment

### Development
```bash
npm run dev  # Vite dev server on port 3000
```

### Production Build
```bash
npm run build  # Creates optimized bundle in dist/
```

### Deployment Options
- **Vercel**: Zero-config deployment for Vite apps
- **Netlify**: Static site hosting with CDN
- **AWS S3 + CloudFront**: Scalable static hosting
- **GitHub Pages**: Free hosting for public repos

## Testing Strategy (Recommended)

### Unit Tests
- Component rendering (React Testing Library)
- State management (Zustand store)
- Utility functions (document parser)

### Integration Tests
- Complete user flows (Cypress)
- File upload and parsing
- Prototype generation
- Navigation between screens

### E2E Tests
- Full application workflow
- Cross-browser compatibility
- Mobile responsiveness


