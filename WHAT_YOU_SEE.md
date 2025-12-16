# What You See in the UI - Visual Guide

## 🏠 Landing Page

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│  ⚡ Rapidly                                         [Home]  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│               Document Visualizer                             │
│                                                               │
│   Ever opened a PRD, HLD or RFC and wished there            │
│   was a quick, visual version, something you could           │
│   grasp in seconds?                                          │
│                                                               │
│   This tool takes long, complex documents and                │
│   instantly turns them into easy-to-understand               │
│   visuals like flowcharts, diagrams, or prototypes.          │
│                                                               │
│           [📄 Visualize a Document →]                        │
│                                                               │
│   ┌───────────────────────────────────────────────────┐     │
│   │  How it works                                      │     │
│   │  1. Upload your PRD, HLD, RFC, or design doc     │     │
│   │  2. AI analyzes structure and requirements        │     │
│   │  3. View visual prototype with flows              │     │
│   └───────────────────────────────────────────────────┘     │
│                                                               │
│   ┌──────────────────────────────────────────────────────┐  │
│   │ 🤖 [STATUS BANNER - Changes color by mode]          │  │
│   │                                                       │  │
│   │ DEMO MODE (Red):                                     │  │
│   │ 💡 Demo Mode: Add VITE_OPENAI_API_KEY to...        │  │
│   │                                                       │  │
│   │ SINGLE-AGENT (Blue):                                │  │
│   │ ⚡ Single-Agent Mode: AI-powered diagram           │  │
│   │    generation with Planner → Executor...            │  │
│   │                                                       │  │
│   │ MULTI-AGENT (Purple):                               │  │
│   │ 🚀 Multi-Agent Mode Active: 4 specialized          │  │
│   │    agents with 3-loop quality assurance...          │  │
│   └──────────────────────────────────────────────────────┘  │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 📤 Upload Page

### Layout
```
┌─────────────────────────────────────────────────────────────┐
│  ⚡ Rapidly                                         [Home]  │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│            Visualize Your Documents                           │
│   Upload one or more PRDs, HLDs, or design docs              │
│   💡 Upload multiple documents to see the complete picture   │
│                                                               │
│   Progress: [✓ Upload] ── [○ Generate] ── [○ View]          │
│                                                               │
│   ┌───────────────────────────────────────────────────┐     │
│   │  Drag & drop your documents                        │     │
│   │  or click to browse (multiple files supported)     │     │
│   │                                                     │     │
│   │           📤 [Upload Icon]                         │     │
│   │                                                     │     │
│   │  .txt  .md  .docx  .pdf                           │     │
│   └───────────────────────────────────────────────────┘     │
│                                                               │
│   AFTER UPLOADING FILES:                                     │
│   ┌───────────────────────────────────────────────────┐     │
│   │  ✓ 2 documents uploaded                           │     │
│   │  Click or drag to add more files                  │     │
│   │                         [+ Add more documents]     │     │
│   └───────────────────────────────────────────────────┘     │
│                                                               │
│   Uploaded Documents:                                        │
│   ┌─────────────────────────────────────────────────────┐   │
│   │ 📄 Task-Management-PRD.pdf    (245 KB)      [X]   │   │
│   │ 📄 UI-Mockups.md               (12 KB)       [X]   │   │
│   └─────────────────────────────────────────────────────┘   │
│                                                               │
│   Combined Preview:                      (1,247 characters)  │
│   ┌─────────────────────────────────────────────────────┐   │
│   │ === Document 1: Task-Management-PRD.pdf ===        │   │
│   │ Task Management System - Requirements               │   │
│   │ Goals: Enable team collaboration...                │   │
│   │ ...                                                 │   │
│   └─────────────────────────────────────────────────────┘   │
│                                                               │
│   [✨ Generate Interactive Prototype from 2 Documents]      │
│                                                               │
│           [Load example with requirements & UI mockups]      │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## ⚙️ Generation Progress (Multi-Agent Mode)

### What You See
```
┌─────────────────────────────────────────────────────────────┐
│                     Generating...                             │
│                                                               │
│              [⚙️ Spinning Loader Icon]                        │
│                                                               │
│    🤖 Multi-Agent Pipeline Active                            │
│                                                               │
│    ┌─────────────────────────────────────────────────────┐  │
│    │  Step 1/6: Collecting document intelligence...      │  │
│    │  Agent: DocumentIntelligenceAgent                   │  │
│    │  [████████████████████░░░░] 75%                     │  │
│    └─────────────────────────────────────────────────────┘  │
│                                                               │
│    Recent Activity:                                          │
│    ✓ Parsed 2 documents (1,247 chars total)                │
│    ⏳ Extracting goals and requirements...                  │
│    ⏳ Identifying user problems...                          │
│                                                               │
└─────────────────────────────────────────────────────────────┘

[After 15 seconds, updates to:]

┌─────────────────────────────────────────────────────────────┐
│                     Generating...                             │
│                                                               │
│              [⚙️ Spinning Loader Icon]                        │
│                                                               │
│    🤖 Multi-Agent Pipeline Active                            │
│                                                               │
│    ┌─────────────────────────────────────────────────────┐  │
│    │  Step 2/6: Researching design patterns...           │  │
│    │  Agent: ResearchAgent                                │  │
│    │  [████████████░░░░░░░░] 45%                         │  │
│    └─────────────────────────────────────────────────────┘  │
│                                                               │
│    Recent Activity:                                          │
│    ✓ Extracted 5 goals, 8 requirements, 3 constraints      │
│    ⏳ Searching design patterns...                          │
│    ⏳ Finding UI component libraries...                     │
│                                                               │
└─────────────────────────────────────────────────────────────┘

[Continues through steps 3-6...]

┌─────────────────────────────────────────────────────────────┐
│                   ✓ Prototype Ready!                          │
│                                                               │
│              [✓ Green Checkmark Animation]                    │
│                                                               │
│    Your interactive prototype has been generated!            │
│    Quality Score: 92/100                                     │
│                                                               │
│              Redirecting to prototype viewer...               │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Prototype Viewer (Multi-Agent)

### Top Bar
```
┌─────────────────────────────────────────────────────────────┐
│ [← Back]  │  Task Management System                          │
│            (2 documents combined)                            │
│                                                               │
│                    [Quality: 92/100] [flowchart] [Share] [Export]
└─────────────────────────────────────────────────────────────┘
```

### Pipeline Info Banner (Expandable)
```
┌─────────────────────────────────────────────────────────────┐
│ [🤖 i] Multi-Agent Pipeline Results                          │
│        Generated using 4 agents with 3 quality loops         │
│                                                               │
│ [▼ Agent Activity Log & Quality Assessment]                  │
└─────────────────────────────────────────────────────────────┘

[When expanded:]

┌─────────────────────────────────────────────────────────────┐
│ [🤖 i] Multi-Agent Pipeline Results                          │
│        Generated using 4 agents with 3 quality loops         │
│                                                               │
│ [▲ Agent Activity Log & Quality Assessment]                  │
│                                                               │
│ Execution Timeline:                                          │
│                                                               │
│   [🧠] DocumentIntelligenceAgent                             │
│   │    Collected and analyzed requirements                   │
│   │    Confidence: 90%                                       │
│   ↓                                                           │
│   [🔍] ResearchAgent                                         │
│   │    Researched design patterns and solutions              │
│   │    Confidence: 85%                                       │
│   ↓                                                           │
│   [🏗️] BuilderAgent                                          │
│   │    Built interactive prototype                           │
│   │    Confidence: 80%                                       │
│   ↓                                                           │
│   [⚖️] CritiqueAgent                                         │
│   │    Loop 1: Score 78/100                                  │
│   ↓                                                           │
│   [⚖️] CritiqueAgent                                         │
│   │    Loop 2: Score 88/100                                  │
│   ↓                                                           │
│   [⚖️] CritiqueAgent                                         │
│       Loop 3: Score 92/100 ✓ APPROVED                        │
│                                                               │
│ ─────────────────────────────────────────────────────────   │
│                                                               │
│ Quality Assessment Loops:                                    │
│                                                               │
│ ┌──────────────────────────────────────────────────────┐    │
│ │ Loop 1: In Progress                    [78/100]      │    │
│ │                                                        │    │
│ │ Issues Found:                                         │    │
│ │ • [major] Missing error handling in forms             │    │
│ │   Suggestion: Add validation for required fields      │    │
│ │ • [minor] Inconsistent button styling                 │    │
│ │   Suggestion: Apply unified design system             │    │
│ │                                                        │    │
│ │ Improvements Applied:                                 │    │
│ │ ✓ Added input validation                              │    │
│ │ ✓ Unified button styles                               │    │
│ └──────────────────────────────────────────────────────┘    │
│                                                               │
│ ┌──────────────────────────────────────────────────────┐    │
│ │ Loop 2: In Progress                    [88/100]      │    │
│ │                                                        │    │
│ │ Issues Found:                                         │    │
│ │ • [minor] Navigation could be clearer                 │    │
│ │   Suggestion: Add breadcrumbs and screen labels       │    │
│ │                                                        │    │
│ │ Improvements Applied:                                 │    │
│ │ ✓ Added navigation breadcrumbs                        │    │
│ │ ✓ Improved screen labeling                            │    │
│ └──────────────────────────────────────────────────────┘    │
│                                                               │
│ ┌──────────────────────────────────────────────────────┐    │
│ │ Loop 3: ✓ APPROVED                     [92/100] ✓   │    │
│ │                                                        │    │
│ │ Issues Found: None                                    │    │
│ │ Status: Ready for presentation                        │    │
│ │                                                        │    │
│ │ Improvements Applied:                                 │    │
│ │ ✓ Final polish on animations                          │    │
│ │ ✓ Enhanced micro-interactions                         │    │
│ └──────────────────────────────────────────────────────┘    │
│                                                               │
│ ─────────────────────────────────────────────────────────   │
│                                                               │
│ Research Findings:                                           │
│ Design patterns, UI components, and architectural            │
│ decisions researched and applied                             │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

### Main Content

#### With Flowcharts:
```
┌──────────────┬──────────────────────────────────────────────┐
│ SCREENS      │  Overview                                     │
│              │  Current vs Future State Comparison           │
│ ○ Overview   │                                               │
│ ○ Current    │  State Comparison & Transformation Journey   │
│ ○ Future     │                                               │
│ ○ Phase 1    │  [Mermaid Flowchart:]                        │
│ ○ Phase 2    │                                               │
│              │    ┌──────────────┐                           │
│              │    │  📊 Current  │                           │
│              │    │  • Manual    │──.Transform.─┐            │
│              │    │  • Excel     │               │            │
│              │    │  • Slow      │               ▼            │
│              │    └──────────────┘    ┌──────────────────┐   │
│              │                        │  ✨ Future       │   │
│              │                        │  • Automated     │   │
│              │                        │  • Integrated    │   │
│              │                        │  • Fast          │   │
│              │                        └──────────────────┘   │
│              │                                               │
└──────────────┴──────────────────────────────────────────────┘
```

#### With Interactive Screens:
```
┌──────────────┬──────────────────────────────────────────────┐
│ SCREENS      │  Dashboard                                    │
│              │  Interactive Prototype - Try the features     │
│ ● Dashboard  │                                               │
│ ○ Task       │  ┌──────────────────────┐  ┌────────────┐   │
│ ○ User       │  │  Task Management  +3 │  │  User Mgmt │   │
│ ○ Settings   │  │  Create • View •     │  │  Create •  │   │
│              │  │  Edit • Delete       │  │  View      │   │
│              │  │                       │  │            │   │
│              │  │  Click to manage →   │  │  Click →   │   │
│              │  └──────────────────────┘  └────────────┘   │
│              │                                               │
│              │  ["+3" badge shows items you created!]       │
│              │                                               │
└──────────────┴──────────────────────────────────────────────┘

[Click "Task" card:]

┌──────────────┬──────────────────────────────────────────────┐
│ SCREENS      │  Task Management                              │
│              │                                               │
│ ○ Dashboard  │  [🔍 Search tasks...]                        │
│ ● Task       │                                               │
│ ○ User       │  [+ Create New Task]                         │
│ ○ Settings   │                                               │
│              │  ┌────────────────────────────────────────┐  │
│              │  │ NAME       STATUS    DATE      ACTIONS │  │
│              │  ├────────────────────────────────────────┤  │
│              │  │ My Task NEW Active    Today     [Edit] │  │
│              │  │ Sample 1    Active    Jan 15    [Edit] │  │
│              │  │ Sample 2    Pending   Jan 16    [Edit] │  │
│              │  │ Sample 3    Complete  Jan 17    [Edit] │  │
│              │  └────────────────────────────────────────┘  │
│              │                                               │
│              │  ✓ You've created 1 task                     │
│              │                                               │
│              │  [Back to Dashboard]                         │
└──────────────┴──────────────────────────────────────────────┘

[Click "+ Create New Task":]

┌──────────────┬──────────────────────────────────────────────┐
│ SCREENS      │  Task Management                              │
│              │                                               │
│ ○ Dashboard  │  ┌────────────────────────────────────────┐  │
│ ● Task       │  │ Create New Task                        │  │
│ ○ User       │  │                                         │  │
│ ○ Settings   │  │ Title:                                  │  │
│              │  │ [Fix login bug_____________]           │  │
│              │  │                                         │  │
│              │  │ Description:                            │  │
│              │  │ [Users can't login with___]            │  │
│              │  │ [special characters_______]            │  │
│              │  │ [________________________]            │  │
│              │  │                                         │  │
│              │  │  [Create]  [Cancel]                    │  │
│              │  └────────────────────────────────────────┘  │
│              │                                               │
└──────────────┴──────────────────────────────────────────────┘

[After clicking "Create":]

    [Green toast appears top-right:]
    ┌─────────────────────────────────┐
    │ ✓ Task created successfully!    │
    └─────────────────────────────────┘

[Table now shows:]
┌────────────────────────────────────────┐
│ NAME              STATUS    ACTIONS    │
├────────────────────────────────────────┤
│ Fix login bug NEW Active      [Edit]   │  ← YOUR NEW TASK!
│ Sample 1          Active      [Edit]   │
│ Sample 2          Pending     [Edit]   │
└────────────────────────────────────────┘

✓ You've created 1 task
```

---

## 🎯 Summary: What You Experience

### Mode Comparison

| What You Do | Demo Mode | Single-Agent | Multi-Agent |
|-------------|-----------|--------------|-------------|
| **Upload** | Simple text | Any document | Multiple docs |
| **Wait time** | 5 seconds | 30 seconds | 2-3 minutes |
| **See progress** | Basic spinner | 3 steps | 6 detailed steps |
| **Get prototype** | Static screens | Diagrams + UI | Full interactive + logs |
| **Quality info** | None | Confidence % | Score 0-100 + reports |
| **Agent logs** | ❌ | ❌ | ✅ Full timeline |
| **Critique reports** | ❌ | ❌ | ✅ 3 loops |
| **Research docs** | ❌ | ❌ | ✅ Pattern library |
| **Interactive** | Limited | Good | Excellent |

### Key Visual Indicators

🔴 **Red Banner** = Demo mode  
🔵 **Blue Banner** = Single-agent mode  
🟣 **Purple Banner** = Multi-agent mode  

**Quality Score**:  
- 🟢 **85-100** = Production ready  
- 🟡 **70-84** = Needs review  
- 🔴 **<70** = Requires work  

---

**TL;DR**: You'll see beautiful, interactive prototypes with real working features. In multi-agent mode, you'll also see HOW it was made, WHY decisions were taken, and WHAT quality it achieved! 🚀


