# Rapidly - User Journey Guide

## 🎯 What You Do & See

### Step 1: Landing Page
**What you see:**
- Clean landing page with title "Document Visualizer"
- Tagline: "Ever opened a PRD, HLD or RFC and wished there was a quick, visual version?"
- Big button: "Visualize a Document"
- Info banner showing AI mode (demo vs AI-powered vs multi-agent)

**What you do:**
- Click "Visualize a Document"

---

### Step 2: Upload Page
**What you see:**
- Drag & drop zone
- Support for multiple files (.txt, .md, .docx, .pdf)
- Message: "💡 Upload multiple documents to see the complete picture"
- Progress steps: Upload → Generate → View

**What you do:**
- Drag & drop one or more documents (PRD, HLD, design docs, etc.)
- OR click "Load example with requirements & UI mockups"
- See uploaded files listed with remove buttons
- Click "Generate Interactive Prototype from X Documents"

---

### Step 3: Generation (Multi-Agent Mode)

#### If `VITE_USE_MULTI_AGENT=true`:

**Progress indicators you see:**

1. **"Collecting and analyzing document intelligence..."** (Step 1/6)
   - Agent: Document Intelligence Agent
   - Activity: Extracting goals, problems, requirements
   - Duration: ~10-15 seconds

2. **"Researching design patterns and solutions..."** (Step 2/6)
   - Agent: Research Agent
   - Activity: Finding UI patterns, frameworks, backend solutions
   - Duration: ~15-20 seconds

3. **"Validating research findings..."** (Step 3/6)
   - Agent: Critique Agent (Research validation)
   - Activity: Checking research quality
   - Duration: ~10 seconds

4. **"Building initial prototype..."** (Step 4/6)
   - Agent: Builder Agent
   - Activity: Creating screens, components, flows
   - Duration: ~15-20 seconds

5. **"Critique loop 1/3: Identifying issues..."** (Step 5/6)
   - Agent: Critique Agent
   - Activity: Finding major errors
   - Duration: ~10 seconds

6. **"Critique loop 2/3: Improving quality..."** (Step 5/6)
   - Agent: Critique Agent
   - Activity: Enhancing UX and alignment
   - Duration: ~10 seconds

7. **"Critique loop 3/3: Final polish..."** (Step 5/6)
   - Agent: Critique Agent
   - Activity: Last quality check
   - Duration: ~10 seconds

8. **"Pipeline complete! Prototype ready."** (Step 6/6)
   - Green checkmark animation
   - Success message
   - Auto-redirect in 1.5 seconds

**Total time: ~2-3 minutes**

#### If single-agent mode (default):
- Faster, simpler progress (3 steps, ~30 seconds)

---

### Step 4: Prototype Viewer

**What you see at the top:**

**Header Bar:**
- Back button
- Prototype name (e.g., "Task Management System")
- Source document name
- Quality badges:
  - Diagram type chip (if Mermaid)
  - Confidence score chip: "85% confidence" (green if >75%, yellow otherwise)
  - **Multi-Agent**: Quality score chip: "Score: 92/100"
- Share and Export buttons

**For Multi-Agent prototypes, you also see:**

**Agent Activity Log (Expandable Panel):**
```
🤖 Multi-Agent Pipeline Results
Final Quality Score: 92/100

Agent Timeline:
✓ DocumentIntelligenceAgent - Collected requirements (Confidence: 90%)
✓ ResearchAgent - Found 12 design patterns (Confidence: 85%)
✓ BuilderAgent - Built prototype (Confidence: 80%)
✓ CritiqueAgent - Loop 1: Score 78/100
✓ CritiqueAgent - Loop 2: Score 88/100
✓ CritiqueAgent - Loop 3: Score 92/100 ✓ APPROVED
```

**Main Content Area:**

**Left Sidebar:**
- Screen list with navigation
- Shows all generated screens (5-8 typically)
- Click to switch screens

**Center Stage:**

#### For flow-based documents (Current State / Future State):
- **Mermaid flowchart diagrams**
- Color-coded states (red for current, green for future)
- Animated transitions

#### For requirements-based documents:
- **Interactive Dashboard**
  - Feature cards you can click
  - Shows "+X" badges for items you've created
  
- **Management Screens**
  - **Search bars** (type to search - actually works!)
  - **"+ Create" buttons** (opens real forms)
  - **Data tables** with sample + your created items
  - **Calculators** (input values, click calculate, see results)
  - **Upload widgets** (click to upload, see file list)
  - Status badges, edit buttons

**Bottom Panel (Multi-Agent only):**

**Research Findings Tab:**
```
📚 Design Patterns Used:
- Card-based Dashboard (Reasoning: Clear visual hierarchy for task overview)
- Master-Detail Pattern (Reasoning: Efficient for CRUD operations)
- Search & Filter (Reasoning: Handles large datasets)

🎨 UI Components:
- Material Design Cards
- Data Tables with Actions
- Modal Forms

🏗️ Backend Patterns:
- REST API Architecture
- CRUD Operations
- Real-time Updates
```

**Critique Reports Tab:**
```
⚖️ Quality Assessment

Loop 1: Initial Review (Score: 78/100)
Issues Found:
• [Major] Missing error handling in forms
• [Minor] Inconsistent button styling
Improvements: Added validation, unified design system

Loop 2: Quality Enhancement (Score: 88/100)
Issues Found:
• [Minor] Navigation could be clearer
Improvements: Added breadcrumbs, improved labels

Loop 3: Final Polish (Score: 92/100) ✓ APPROVED
Issues Found: None
Status: Ready for presentation
```

---

### Step 5: Interaction

**What you can do:**

1. **Navigate between screens** (sidebar)
2. **Search and filter** data (type in search box)
3. **Create new items:**
   - Click "+ Create New Task/User/etc"
   - Fill form (title, description)
   - Click "Create"
   - See green success toast
   - Item appears in table with "NEW" badge
4. **View created items counter**: "You've created 3 tasks"
5. **Use calculator**: Enter values, click calculate, see result
6. **Upload files**: Click upload area, see uploaded files
7. **Edit items**: Click edit button (shows alert in demo)
8. **Return to dashboard**: See "+3" badge on card

---

## 🎨 Visual Comparison

### Demo Mode (No API Key)
```
📄 Upload → 🔄 Quick Parse → 📊 Basic Screens
Time: 5 seconds
Quality: ⭐⭐ Basic
```

### Single-Agent Mode (with API key)
```
📄 Upload → 🤖 Rapidly AI → 📊 Mermaid + Interactive
Time: 30 seconds
Quality: ⭐⭐⭐ Good
Features: Diagrams, flowcharts, basic interactions
```

### Multi-Agent Mode (VITE_USE_MULTI_AGENT=true)
```
📄 Upload → 
🤖 Collector (analyze) → 
🔍 Research (patterns) → 
⚖️ Critique (validate) → 
🏗️ Builder (create) → 
⚖️ Critique Loop 1 (fix) → 
⚖️ Critique Loop 2 (improve) → 
⚖️ Critique Loop 3 (polish) → 
✅ High-Quality Prototype

Time: 2-3 minutes
Quality: ⭐⭐⭐⭐⭐ Excellent
Features:
- Documented decision-making
- Research-backed patterns
- 3-loop quality assurance
- Agent activity logs
- Quality score (0-100)
- Design rationale
- Fully functional interactions
```

---

## 🎬 Example Session

**User uploads:** "Task Management System.pdf" + "UI Mockups.md"

**System analyzes:**
- Goals: Team collaboration, task tracking
- User problems: Disorganization, missed deadlines
- Requirements: Create, assign, track, notify

**Research finds:**
- Pattern: Kanban board (Trello-style)
- Components: Drag-drop cards, status columns
- Backend: REST API, WebSocket for real-time

**Builder creates:**
- Dashboard with task overview cards
- Task list with search & filter
- Create task form
- Task detail view
- Settings page

**Critiques improve:**
- Loop 1: Adds error handling, validates inputs
- Loop 2: Improves navigation, adds breadcrumbs
- Loop 3: Polishes styling, adds micro-interactions

**User gets:**
- 5 interactive screens
- Working search
- Functional create form
- Real data table
- 92/100 quality score
- Complete agent log
- Research documentation

---

## 💡 Tips

1. **Upload multiple files** for richer context
2. **Include "Requirements:" section** to trigger functional prototypes
3. **Mention UI mockups** for better visual design
4. **Enable multi-agent** for production-ready quality
5. **Check agent logs** to understand decisions
6. **Use critique reports** for quality insights

---

## 🚀 Try It Now!

1. Set `VITE_USE_MULTI_AGENT=true` in `.env.local`
2. Go to http://localhost:3000
3. Click "Visualize a Document"
4. Upload your PRD/HLD or load example
5. Watch the agents work!
6. Interact with your prototype
7. Check the quality score and logs

**The magic is in the details** - every decision is documented, every pattern is researched, every screen is interactive! 🎉


