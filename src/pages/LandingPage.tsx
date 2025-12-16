import { Link } from 'react-router-dom'
import { Box, Container, Typography, Button, Paper, Stack } from '@mui/material'
import { Description, ArrowForward } from '@mui/icons-material'

export default function LandingPage() {
  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography variant="h2" component="h1" gutterBottom fontWeight={600}>
          Document Visualizer
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 3, maxWidth: '700px', mx: 'auto' }}>
          Ever opened a PRD, HLD or RFC or design doc and wished there was a quick, visual version, 
          something you could grasp in seconds?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: '700px', mx: 'auto' }}>
          This tool takes long, complex documents and instantly turns them into easy-to-understand visuals 
          like flowcharts, diagrams, or prototypes.
        </Typography>
        
        <Button
          component={Link}
          to="/generate"
          variant="contained"
          size="large"
          startIcon={<Description />}
          endIcon={<ArrowForward />}
          sx={{ px: 4, py: 1.5 }}
        >
          Visualize a Document
        </Button>
      </Box>

      <Paper 
        elevation={0} 
        sx={{ 
          p: 4, 
          bgcolor: 'transparent',
          border: '1px solid',
          borderColor: 'rgba(255, 255, 255, 0.2)',
          borderRadius: 3,
        }}
      >
        <Typography variant="h6" gutterBottom fontWeight={500}>
          How it works
        </Typography>
        <Stack spacing={2} component="ol" sx={{ pl: 2, '& li': { listStyle: 'decimal' } }}>
          <Typography component="li" variant="body1">
            Upload your PRD, HLD, RFC, or any technical document (.txt, .md, .docx, .pdf)
          </Typography>
          <Typography component="li" variant="body1">
            AI analyzes the document structure, components, and flows
          </Typography>
          <Typography component="li" variant="body1">
            View a visual prototype showing screens, components, and user flows
          </Typography>
        </Stack>
      </Paper>

      <Box sx={{ mt: 4, textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Internal tool for faster document comprehension
        </Typography>
      </Box>

      <Paper
        elevation={0}
        sx={{
          mt: 6,
          p: 2,
          bgcolor: import.meta.env.VITE_USE_MULTI_AGENT === 'true' 
            ? 'rgba(139, 123, 232, 0.1)' 
            : import.meta.env.VITE_OPENAI_API_KEY 
            ? 'rgba(33, 150, 243, 0.1)' 
            : 'rgba(255, 107, 122, 0.1)',
          border: '1px solid',
          borderColor: import.meta.env.VITE_USE_MULTI_AGENT === 'true' 
            ? 'rgba(139, 123, 232, 0.3)' 
            : import.meta.env.VITE_OPENAI_API_KEY 
            ? 'rgba(33, 150, 243, 0.3)' 
            : 'rgba(255, 107, 122, 0.3)',
          borderRadius: 2,
          display: 'flex',
          alignItems: 'center',
          gap: 1.5,
        }}
      >
        <Box
          sx={{
            width: 20,
            height: 20,
            borderRadius: '50%',
            border: '2px solid',
            borderColor: import.meta.env.VITE_USE_MULTI_AGENT === 'true' 
              ? '#8B7BE8' 
              : import.meta.env.VITE_OPENAI_API_KEY 
              ? '#2196F3' 
              : '#FF6B7A',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          <Typography 
            variant="caption" 
            sx={{ 
              color: import.meta.env.VITE_USE_MULTI_AGENT === 'true' 
                ? '#8B7BE8' 
                : import.meta.env.VITE_OPENAI_API_KEY 
                ? '#2196F3' 
                : '#FF6B7A', 
              fontWeight: 600, 
              fontSize: '0.75rem' 
            }}
          >
            {import.meta.env.VITE_USE_MULTI_AGENT === 'true' ? '🤖' : 'i'}
          </Typography>
        </Box>
        <Box>
          <Typography variant="body2" color="text.secondary">
            {import.meta.env.VITE_USE_MULTI_AGENT === 'true'
              ? "🚀 Multi-Agent Mode Active: 4 specialized agents (Collector, Research, Builder, Critique) with 3-loop quality assurance and RAG memory."
              : import.meta.env.VITE_OPENAI_API_KEY 
              ? "⚡ Single-Agent Mode: AI-powered diagram generation with Planner → Executor → Critic pipeline and Mermaid rendering."
              : "💡 Demo Mode: Add VITE_OPENAI_API_KEY to .env.local for AI-powered generation. Add VITE_USE_MULTI_AGENT=true for full multi-agent pipeline."
            }
          </Typography>
        </Box>
      </Paper>
    </Container>
  )
}

