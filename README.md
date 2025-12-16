# Rapidly - From PRD to Prototype

<div align="center">

**Transform requirements documents into interactive, production-quality prototypes in minutes.**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)](https://reactjs.org/)
[![Material-UI](https://img.shields.io/badge/Material--UI-0081CB?style=flat&logo=mui&logoColor=white)](https://mui.com/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Problem Statement](#-problem-statement)
- [Architecture](#-architecture)
- [Agent Pipeline](#-agent-pipeline)
- [System Workflow](#-system-workflow)
- [Interactive Builder Features](#-interactive-builder-features)
- [Use Cases](#-use-cases)
- [Technical Stack](#-technical-stack)
- [Getting Started](#-getting-started)
- [Configuration](#-configuration)
- [Future Work](#-future-work)
- [Contributing](#-contributing)

---

## 🎯 Overview

**Rapidly** is an AI-powered prototyping platform that converts product requirements documents (PRDs), high-level designs (HLDs), and other specification documents into fully interactive UI prototypes. It bridges the gap between written requirements and visual design by automating the translation of text-based specifications into functional, clickable prototypes styled with production-quality design systems.

### What Makes Rapidly Different?

- **Multi-Agent AI Pipeline**: Uses a sophisticated 4-agent system with quality assurance loops
- **Design System Integration**: Generated prototypes adopt the Royalty Studio design language (dark theme, modern UI components, branded styling)
- **Interactive Editing**: Built-in AI chat and drag-and-drop tools for rapid iteration
- **Data-Driven Scenarios**: Switch between different data states (baseline, high-volume, empty, regional) to test edge cases
- **RAG-Powered Intelligence**: Maintains context and learns from user feedback to improve suggestions
- **One-Command Local Setup**: Ships and runs entirely locally with no external dependencies (optional OpenAI API for enhanced features)

---

## 🔥 Problem Statement

### The Challenge

Product teams face a critical gap between requirements and implementation:

1. **Requirements are text-heavy**: PRDs and HLDs are written documents that stakeholders find hard to visualize
2. **Design iteration is slow**: Waiting for designers to create mockups delays feedback cycles
3. **Prototyping is manual**: Developers spend days building throwaway prototypes to validate ideas
4. **Context is lost**: Requirements get interpreted differently by different team members
5. **Edge cases are missed**: Teams often forget to consider empty states, error scenarios, and high-volume data

### The Solution

Rapidly **automates the entire PRD-to-prototype pipeline**:

```
📄 Upload Document → 🤖 AI Agents Analyze → 🎨 Generate Prototype → 🔧 Interactive Editing
```

By the time you finish reading a PRD, Rapidly has already generated a working prototype you can click through, edit via natural language, and share with stakeholders for immediate feedback.

---

## 🏗️ Architecture

Rapidly is built as a **sequential multi-agent pipeline** where each agent has a specialized role. The system operates in three modes:

### 🚀 Multi-Agent Mode (Recommended)

A sophisticated pipeline of 4 specialized agents with built-in quality assurance:

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│  Collector  │─────▶│  Research   │─────▶│   Builder   │─────▶│  Critique   │
│    Agent    │      │    Agent    │      │    Agent    │      │    Agent    │
└─────────────┘      └─────────────┘      └─────────────┘      └─────────────┘
      │                     │                     │                     │
      └─────────────────────┴─────────────────────┴─────────────────────┘
                                    │
                              3-Loop Quality
                              Assurance + RAG
```

### ⚡ Single-Agent Mode

A streamlined pipeline for faster results:

```
┌─────────────┐      ┌─────────────┐      ┌─────────────┐
│   Planner   │─────▶│  Executor   │─────▶│   Critic    │
└─────────────┘      └─────────────┘      └─────────────┘
```

### 💡 Demo Mode

No API key required - generates rule-based prototypes for exploration.

---

## 🤖 Agent Pipeline

### 1️⃣ **Data Collection Agent (Collector)**

**Purpose**: Extract, structure, and normalize raw data from uploaded documents.

**Input**: 
- Uploaded document(s) (PDF, TXT, MD, DOCX)
- Document metadata (filename, size, type)

**Process**:
- Parses document text using OCR/extraction libraries
- Identifies key sections (requirements, user stories, features, entities)
- Extracts actionable items using NLP pattern matching
- Detects entities (users, contracts, payments, workflows, etc.)
- Identifies actions (create, view, edit, delete, search, etc.)
- Generates a structured requirements object

**Output**:
```json
{
  "requirements": [
    "1. Create contract",
    "2. View earnings dashboard",
    "3. Edit user profile"
  ],
  "entities": ["contract", "user", "payment", "workflow"],
  "actions": ["Create", "View", "Edit", "Delete"],
  "rawText": "..."
}
```

**Why It Matters**: Clean, structured data is critical for downstream agents. Poor collection leads to misaligned prototypes.

---

### 2️⃣ **Research Agent**

**Purpose**: Investigate design patterns, best practices, and domain knowledge to inform prototype generation.

**Input**:
- Structured requirements from Collector
- Entity and action lists
- Context about the application domain

**Process**:
- Queries RAG (Retrieval-Augmented Generation) memory for similar past prototypes
- Searches design pattern libraries for UI best practices
- Analyzes entity types to determine appropriate visualizations:
  - **Dashboards** for metrics/KPIs
  - **Tables** for list views
  - **Forms** for creation/editing
  - **Cards** for summaries
- Identifies relationships between entities (one-to-many, hierarchical, etc.)
- Recommends component types and layouts

**Output**:
```json
{
  "recommendedScreens": ["Dashboard", "Contract List", "Contract Detail", "User Profile"],
  "componentSuggestions": {
    "Dashboard": ["KPI cards", "trend charts", "activity timeline"],
    "Contract List": ["data table", "filters", "search bar"]
  },
  "designPatterns": ["master-detail", "wizard flow", "tab navigation"],
  "stylingGuidelines": {
    "theme": "Royalty Studio",
    "primaryColor": "#8B7BE8",
    "layout": "sidebar navigation"
  }
}
```

**Why It Matters**: Prevents generic, cookie-cutter UIs. The Research Agent ensures prototypes follow industry best practices and domain conventions.

---

### 3️⃣ **Translation Agent**

**Purpose**: Convert structured requirements and design recommendations into a standardized UI component schema.

**Input**:
- Requirements from Collector
- Design recommendations from Research Agent

**Process**:
- Maps requirements to UI screens (Dashboard, List View, Detail View, etc.)
- Translates each requirement into concrete UI components:
  - **"View earnings"** → KPI card with icon, gradient, trend line
  - **"Create contract"** → Form with input fields, validation, submit button
  - **"List users"** → Data table with columns, sorting, pagination
- Applies Royalty Studio design tokens (colors, gradients, typography, spacing)
- Generates component props (icons, counts, subtexts, trends)
- Creates navigation structure (sidebar links, top nav)

**Output**:
```json
{
  "screens": [
    {
      "id": "dashboard",
      "name": "Dashboard",
      "route": "/dashboard",
      "components": [
        {
          "id": "kpi-1",
          "type": "INTERACTIVE_CARD",
          "props": {
            "title": "Contracts",
            "icon": "FileText",
            "gradient": "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            "initialCount": 247,
            "trend": "+15% growth"
          }
        }
      ]
    }
  ],
  "navigation": { ... }
}
```

**Why It Matters**: This agent is the bridge between abstract requirements and concrete UI. It enforces consistency and ensures all prototypes follow the same component schema.

---

### 4️⃣ **Builder Agent**

**Purpose**: Render the translated component schema into an interactive React application.

**Input**:
- UI component schema from Translation Agent
- Design tokens and styling rules

**Process**:
- Generates React components from schema using a renderer (`PrototypeRenderer.tsx`)
- Applies Royalty Studio styling:
  - Dark theme background (`#0F0F0F`)
  - Gradient KPI cards
  - Sidebar navigation with hover effects
  - Top navigation bar
- Injects sample data for realism (counts, trends, timestamps)
- Wires up navigation and routing
- Enables interactive editing mode (drag-and-drop, delete, resize)
- Integrates AI chat for natural language modifications

**Output**:
- A fully interactive React prototype running at `localhost:3000`
- State managed via Zustand (`prototypeStore.ts`)
- Real-time editing capabilities

**Why It Matters**: This is the final output users see. The Builder must produce pixel-perfect, production-quality UI that matches the Royalty Studio design system.

---

### 5️⃣ **Critique Agent** (Quality Assurance)

**Purpose**: Review the generated prototype and provide feedback to improve quality.

**Input**:
- Generated prototype from Builder
- Original requirements from Collector

**Process**:
- **Completeness Check**: Verifies all requirements are represented in the UI
  - Missing screens?
  - Missing actions (Create/Edit/Delete)?
- **Design Validation**: Checks for design system compliance
  - Correct colors and gradients?
  - Proper spacing and typography?
  - Accessibility (contrast ratios, ARIA labels)?
- **Data Realism**: Ensures sample data is believable
  - Are counts realistic?
  - Are trends sensible?
- **Interaction Logic**: Validates that buttons, forms, and navigation work correctly
- **Divergence Detection**: Compares output to RAG memory to flag unusual patterns

**Output**:
```json
{
  "qualityScore": 0.92,
  "issues": [
    {
      "severity": "warning",
      "component": "kpi-card-3",
      "message": "Low contrast ratio (3.2:1) - recommend darkening text"
    }
  ],
  "suggestions": [
    "Add empty state component for Contract List",
    "Consider adding a filter bar to Dashboard"
  ],
  "requiresRebuild": false
}
```

**Process**: If `requiresRebuild: true`, the system loops back to the Builder Agent with feedback. This continues for up to 3 iterations until quality gates pass.

**Why It Matters**: Prevents shipping broken or incomplete prototypes. The Critique Agent acts as an automated QA engineer, catching issues before human review.

---

## 🔄 System Workflow

### Step-by-Step Data Flow

#### 1. **Document Upload**
```typescript
User uploads PDF/TXT → GeneratorPage.tsx → onDrop()
```
- User drags & drops document(s) into the upload zone
- Files are read and combined into a single text string
- `parseDocumentToInstructions()` is called immediately

#### 2. **Data Collection**
```typescript
parseDocumentToInstructions(text) → Collector Agent
```
- Extracts lines with >20 characters
- Identifies action keywords (create, view, edit, delete, etc.)
- Detects entities using regex patterns
- Cross-references actions × entities to generate requirements
- Formats as numbered list with markdown sections

**Example**:
```markdown
# 📋 Requirements

## What the prototype should do:

1. Create contract
2. View earnings dashboard
3. Edit user profile
4. Delete payment record

## 🏷️ Key Entities:
• Contract
• User
• Payment
• Workflow

## 🎯 Actions:
• Create
• View
• Edit
• Delete
```

#### 3. **User Review & Editing**
```typescript
User edits parsedInstructions → textarea state update
```
- User can add/remove/modify requirements
- Original document text is hidden (only parsed requirements used)
- Generate button disabled if requirements empty

#### 4. **Research Phase** (if Multi-Agent Mode)
```typescript
Research Agent analyzes requirements → queries RAG → recommends patterns
```
- Determines optimal screen structure
- Suggests component types for each requirement
- Retrieves similar prototypes from history

#### 5. **Translation Phase**
```typescript
Translation Agent → generateFunctionalScreens()
```
- Creates screen objects (Dashboard, List Views, Detail Views, Forms)
- Maps requirements to components with Royalty Studio styling
- Generates props for each component (icons, colors, gradients, counts)

#### 6. **Building Phase**
```typescript
Builder Agent → prototypeGenerator.ts → Zustand store
```
- Prototype object saved to `usePrototypeStore`
- User redirected to `/prototype/:id`
- `PrototypeRenderer.tsx` renders components

#### 7. **Critique Phase** (if Multi-Agent Mode)
```typescript
Critique Agent → validates output → flags issues
```
- Runs accessibility checks
- Validates design token usage
- Checks for missing requirements
- If issues found, loops back to Builder (max 3 times)

#### 8. **Interactive Editing**
```typescript
User interacts with prototype → PrototypeChat / Drag & Drop
```
- **Chat**: User types "remove the task card" → `handleApplyPatch()` → Zustand update
- **Drag & Drop**: User drags component → `handleDragEnd()` → reorder components
- **Scenario Switching**: User clicks scenario dropdown → data rebind

---

## 🔧 Interactive Builder Features

### 💬 Prototype Chat

**Purpose**: Natural language interface for modifying prototypes.

**Capabilities**:
- **Remove components**: "Remove the task card" → finds and deletes matching component
- **Add components**: "Add a new chart" → generates new chart component with default styling
- **Update styling**: "Make the title bigger" → updates fontSize prop
- **General requests**: Any instruction generates an appropriate `ui_patch`

**Architecture**:
```
User message → PrototypeChat.tsx → handleSend() → generate ui_patch → onApplyPatch()
                                                                            ↓
PrototypeViewerPage.tsx → handleApplyPatch() → parse ops → Zustand actions
```

**Patch Format** (JSON DSL):
```json
{
  "type": "ui_patch",
  "ops": [
    {
      "op": "remove",
      "target": "task"
    },
    {
      "op": "add",
      "type": "chart",
      "title": "Revenue Trends",
      "props": { ... }
    },
    {
      "op": "update",
      "target": "title",
      "style": { "fontSize": "48px" }
    }
  ]
}
```

### 🎨 Drag & Drop Layout Surface

**Purpose**: Visual editing for repositioning and organizing components.

**Features**:
- **Drag handles**: Visible on hover when edit mode enabled
- **Delete buttons**: Quick removal of components
- **Visual feedback**: Dragged component becomes semi-transparent
- **Constraints**: Prevents invalid layouts (future: snap-to-grid, breakpoint awareness)

**Implementation**:
```typescript
// PrototypeRenderer.tsx
<Box
  draggable={editMode}
  onDragStart={(e) => handleDragStart(e, component.id)}
  onDragEnd={(e) => handleDragEnd(e, component.id)}
>
  {renderComponent(component)}
</Box>
```

### 🔄 Scenario Switching

**Purpose**: Test prototypes with different data states.

**Scenarios**:
- **Baseline**: Typical production data (moderate counts, positive trends)
- **High Volume**: Stress-test with large numbers
- **Empty State**: Zero data - tests empty state UI
- **Regional**: Localized data (currency, language, timezone)

**Future**: Bind components to dataset registry for automatic data swapping.

---

## 📊 Use Cases

### 1. **Product Managers**
- Quickly visualize PRDs before handing off to design/engineering
- Share clickable prototypes with stakeholders for early feedback
- Iterate on requirements by editing the prototype via chat

### 2. **Designers**
- Generate initial wireframes from requirements as a starting point
- Explore different layouts via drag-and-drop
- Test data scenarios (empty states, high volume) without manual mocks

### 3. **Engineers**
- Validate feasibility of requirements before sprint planning
- Use prototypes as living documentation during implementation
- Demonstrate progress to stakeholders without building production code

### 4. **Startup Teams**
- Rapidly prototype MVPs without hiring designers
- Test multiple product ideas in parallel
- Pivot quickly based on user feedback

### 5. **Enterprise Teams**
- Standardize design systems across products (via Royalty Studio branding)
- Generate internal tools and dashboards from specification documents
- Maintain design-dev parity through automated prototyping

---

## 🛠️ Technical Stack

### **Frontend**
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Material-UI v5** - Component library
- **Tailwind CSS** - Utility-first styling
- **Zustand** - State management
- **React Router v6** - Client-side routing
- **React Query** (future) - Data fetching

### **AI/ML**
- **OpenAI GPT-4** (optional) - Single-agent mode
- **Multi-agent orchestration** (custom) - Agent coordination
- **Local embedding model** (future) - RAG implementation
- **Sentence transformers** (future) - Semantic search

### **Backend** (Local)
- **Node.js** - Runtime
- **File system** - Document parsing
- **In-memory storage** - Prototype persistence (future: IndexedDB/SQLite)

### **Design System**
- **Royalty Studio** - Custom design tokens
- **Dark theme** - Primary UI theme
- **Gradient accents** - Visual hierarchy
- **Icon library** - Material Icons

### **Testing & Quality** (Future)
- **Playwright** - E2E testing
- **Axe-core** - Accessibility validation
- **Chromatic** - Visual regression testing

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** >= 18.x
- **pnpm** >= 8.x (recommended) or npm/yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd "Rapidly - From PRD:HLD to Prototype"

# Install dependencies
pnpm install
```

### Environment Variables

Create a `.env.local` file in the project root:

```bash
# Optional: Enable OpenAI single-agent mode
VITE_OPENAI_API_KEY=sk-...

# Optional: Enable multi-agent mode (recommended)
VITE_USE_MULTI_AGENT=true

# Optional: API endpoints (defaults to local)
# VITE_API_BASE_URL=http://localhost:3000
```

### Running the Application

```bash
# Start development server
pnpm dev

# Application will be available at:
# http://localhost:3000
```

### Building for Production

```bash
# Create production build
pnpm build

# Preview production build locally
pnpm preview
```

---

## ⚙️ Configuration

### Modes

#### Demo Mode (Default)
No configuration required. Generates rule-based prototypes.

```bash
# Just run without any env vars
pnpm dev
```

#### Single-Agent Mode
Requires OpenAI API key. Uses GPT-4 for generation.

```bash
# .env.local
VITE_OPENAI_API_KEY=sk-...
```

#### Multi-Agent Mode (Recommended)
Requires OpenAI API key. Uses 4-agent pipeline.

```bash
# .env.local
VITE_OPENAI_API_KEY=sk-...
VITE_USE_MULTI_AGENT=true
```

### Customizing Design Tokens

Edit `src/services/prototypeGenerator.ts`:

```typescript
function getRoyaltyStudioStyling(entity: string, index: number): RoyaltyStudioStyling {
  return {
    title: entity.charAt(0).toUpperCase() + entity.slice(1) + 's',
    icon: 'YourIconName', // Material UI icon name
    gradient: 'linear-gradient(135deg, #yourColor1 0%, #yourColor2 100%)',
    borderColor: '#yourBorderColor',
    iconColor: '#yourIconColor',
    initialCount: 100,
    subtext: `Manage ${entity} records`,
    trend: '+10% growth'
  };
}
```

### Adding Custom Components

1. Define component type in `src/types/prototype.ts`:

```typescript
export interface UIComponent {
  id: string;
  type: 'card' | 'table' | 'chart' | 'YOUR_NEW_TYPE';
  // ... other props
}
```

2. Add renderer in `src/components/PrototypeRenderer.tsx`:

```typescript
case 'YOUR_NEW_TYPE':
  return <YourNewComponent {...component.props} />;
```

3. Update Translation Agent to generate it in `src/services/prototypeGenerator.ts`.

---

## 🔮 Future Work

### Short-Term (Q1 2024)

- [ ] **Undo/Redo System**: Full history tracking with time-travel debugging
- [ ] **Live Preview Mode**: See changes before applying (sandboxed iframe)
- [ ] **Component Schema Validation**: Enforce strict props and types
- [ ] **Export to Figma**: Generate Figma files from prototypes
- [ ] **Version Control**: Git integration for prototype checkpoints

### Medium-Term (Q2-Q3 2024)

- [ ] **RAG Implementation**: Local embedding model for context retention
- [ ] **Divergence Learning**: Track why users override AI suggestions
- [ ] **A11y Gates**: Automated WCAG 2.1 AA compliance checks
- [ ] **Visual Regression Testing**: Detect unintended design changes
- [ ] **Collaboration Features**: Multi-user editing, comments, annotations
- [ ] **Template Library**: Pre-built prototypes for common use cases

### Long-Term (Q4 2024+)

- [ ] **Code Generation**: Export to production-ready React/Vue/Angular code
- [ ] **API Integration**: Connect prototypes to real backends
- [ ] **Advanced Analytics**: Track user interactions within prototypes
- [ ] **Custom Design Systems**: Beyond Royalty Studio - import your own tokens
- [ ] **Mobile App Support**: React Native code generation
- [ ] **Enterprise SSO**: SAML/OAuth integration for team deployments

---

## 🤝 Contributing

We welcome contributions! Here's how to get started:

### Development Workflow

```bash
# Create a feature branch
git checkout -b feature/your-feature-name

# Make your changes

# Run linting
pnpm lint

# Run type checking
pnpm type-check

# Commit your changes
git commit -m "feat: add your feature description"

# Push and create a PR
git push origin feature/your-feature-name
```

### Coding Standards

- **TypeScript**: All new code must be typed (no `any`)
- **Components**: Use functional components with hooks
- **Styling**: Prefer Material-UI `sx` prop over inline styles
- **State**: Use Zustand for global state, `useState` for local
- **Naming**: `camelCase` for variables/functions, `PascalCase` for components

### Commit Convention

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new feature
fix: resolve bug
docs: update documentation
style: formatting changes
refactor: code restructuring
test: add tests
chore: maintenance tasks
```

---

## 📄 License

[Your License Here - MIT recommended]

---

## 🙏 Acknowledgments

- **Royalty Studio** - Design system inspiration
- **OpenAI** - GPT-4 API for AI capabilities
- **Material-UI** - Component library
- **React Community** - Open-source ecosystem

---

## 📞 Support

- **Issues**: [GitHub Issues](your-repo-url/issues)
- **Discussions**: [GitHub Discussions](your-repo-url/discussions)
- **Email**: [your-email@domain.com]

---

<div align="center">

**Built with ❤️ by [Your Name/Team]**

⭐ Star this repo if you find it helpful!

</div>
