# Getting Started with Rapidly

Welcome to Rapidly! This guide will help you get up and running in minutes.

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- React and React Router for the UI
- TypeScript for type safety
- TailwindCSS for styling
- Framer Motion for animations
- And more!

### 2. Start Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### 3. Try It Out!

1. Visit the homepage to see the landing page
2. Click "Start Prototyping" or navigate to `/generate`
3. Either:
   - Upload your own PRD/spec document (.txt, .md, .docx, or .pdf)
   - Click "Load Example PRD" to use a sample document
4. Click "Generate Prototype with AI"
5. Wait a few seconds while the AI processes your document
6. View and interact with your generated prototype!

## Example Workflow

### Sample PRD Content

Here's an example of what you might include in your PRD:

```
Task Management App - Product Requirements Document

Project Overview:
A modern task management application that helps teams organize work, 
track progress, and collaborate effectively.

Key Features:
- Dashboard with task overview and analytics
- Create, edit, and delete tasks
- Assign tasks to team members
- Set priorities and due dates
- Real-time collaboration
- File attachments and comments
- Progress tracking and reports

User Flows:
1. User can view all tasks on the dashboard
2. User can create a new task with title, description, and assignee
3. User can filter tasks by status, priority, or assignee
4. User can mark tasks as complete
5. User can add comments and files to tasks

Screens:
- Home Dashboard
- Task List View
- Task Detail Screen
- Team Settings
- User Profile
```

## Features Overview

### Document Upload
- Supports multiple formats: .txt, .md, .docx, .pdf
- Drag & drop interface
- Automatic text extraction

### AI Generation
- Analyzes your document for features and requirements
- Identifies user flows and screens
- Generates appropriate UI components
- Creates multi-screen prototypes with navigation

### Interactive Prototype
- View all generated screens
- Click through interactive elements
- Navigate between screens
- See realistic UI components

### Collaboration (Basic)
- Comment system (UI ready)
- Share functionality (UI ready)
- Export options (UI ready)

## Tips for Better Results

1. **Structure Your Document**: Use clear sections for features, user flows, and screens
2. **Be Specific**: Describe the features and functionality you want
3. **List Screens**: Explicitly mention the screens/pages you need
4. **Include User Flows**: Describe how users will interact with your app

## Customization

### Styling
- Edit `tailwind.config.js` to customize colors and theme
- Modify `src/index.css` for global styles

### AI Logic
- Check `src/services/aiService.ts` for the prototype generation logic
- Currently uses a smart mock implementation
- Can be extended to use OpenAI API for more sophisticated results

### Components
- All UI components are in `src/components/`
- Prototype rendering logic is in `src/components/PrototypeRenderer.tsx`

## Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory, ready to deploy to any static hosting service.

## Troubleshooting

### Port Already in Use
If port 3000 is already in use, edit `vite.config.ts` to change the port:

```typescript
server: {
  port: 3001, // or any other port
}
```

### PDF Parsing Issues
PDF parsing requires the pdfjs-dist library which loads a web worker. If you encounter issues:
- Make sure you have a stable internet connection (worker loads from CDN)
- Try with .txt or .md files instead

### Build Errors
If you encounter build errors:
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Try `npm run build` again

## Next Steps

- **Enhance AI**: Integrate OpenAI API for more sophisticated parsing
- **Add Authentication**: Implement user accounts and saved prototypes
- **Export Features**: Add export to Figma, PDF, or code
- **Real-time Collaboration**: Add live commenting and editing
- **Custom Components**: Build a library of custom UI components

Happy prototyping! 🚀


