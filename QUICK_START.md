# Rapidly - Quick Start Guide

## Installation (2 minutes)

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Try It Now (30 seconds)

1. Click "Start Prototyping" on the homepage
2. Click "Load Example PRD" button
3. Click "Generate Prototype with AI"
4. Wait ~2 seconds
5. See your interactive prototype!

## Upload Your Own Document

1. Go to `/generate` page
2. Drag & drop your file (or click to browse)
   - Supported: `.txt`, `.md`, `.docx`, `.pdf`
3. Click "Generate Prototype with AI"
4. View your custom prototype

## Example Document Structure

```
[Project Name]

Project Overview:
[Brief description of your app/feature]

Key Features:
- Feature 1
- Feature 2
- Feature 3

User Flows:
1. User can [action]
2. User can [action]

Screens:
- Screen 1 Name
- Screen 2 Name
```

## What Gets Generated

- ✅ Multiple interactive screens
- ✅ Navigation between screens
- ✅ Buttons, inputs, cards, and more
- ✅ Styled UI components
- ✅ Click-through prototype

## Project Commands

```bash
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Tech Stack

- **React 18** + TypeScript
- **Vite** (fast builds)
- **TailwindCSS** (styling)
- **Framer Motion** (animations)
- **Zustand** (state)
- **React Router** (navigation)

## File Structure

```
src/
├── pages/           # Main pages
│   ├── LandingPage.tsx
│   ├── GeneratorPage.tsx
│   └── PrototypeViewerPage.tsx
├── components/      # Reusable components
├── services/        # Business logic
│   ├── aiService.ts
│   └── documentParser.ts
└── store/          # State management
```

## Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#YOUR_COLOR',
    // ...
  }
}
```

### Improve AI Generation
Edit `src/services/aiService.ts`:
- Modify `parseRequirements()` logic
- Enhance `generateUIComponents()` output
- Add OpenAI API integration

### Add New Component Types
Edit `src/components/PrototypeRenderer.tsx`:
```typescript
case 'your-new-type':
  return <YourComponent {...props} />
```

## Tips for Better Results

1. **Structure your document** with clear sections
2. **List features explicitly** using bullet points
3. **Describe user flows** step by step
4. **Name your screens** clearly
5. **Include details** about functionality

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

### Manual
```bash
npm run build
# Deploy dist/ folder to any static host
```

## Getting Help

- 📖 Read [GETTING_STARTED.md](./GETTING_STARTED.md) for details
- 🏗️ See [ARCHITECTURE.md](./ARCHITECTURE.md) for technical docs
- 📝 Check [examples/](./examples/) for sample documents
- 🐛 Open an issue for bugs
- 💡 Submit PR for improvements

## What's Next?

- [ ] Integrate OpenAI API for smarter generation
- [ ] Add user authentication
- [ ] Enable prototype sharing
- [ ] Export to Figma/code
- [ ] Add component customization
- [ ] Real-time collaboration

---

Built with ❤️ for fast-moving product teams


