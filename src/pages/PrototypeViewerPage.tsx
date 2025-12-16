import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Box, Container, Typography, Button, Paper, Chip, Stack, Alert, List, ListItem, ListItemText, Accordion, AccordionSummary, AccordionDetails } from '@mui/material'
import { ArrowBack, Share, Download, CheckCircle, Warning, ExpandMore, Psychology, Search as SearchIcon, Build, RateReview, Edit, Chat, DragIndicator, DataObject } from '@mui/icons-material'
import { usePrototypeStore, UIComponent } from '../store/prototypeStore'
import MermaidViewer from '../components/MermaidViewer'
import PrototypeRenderer from '../components/PrototypeRenderer'
import ScreenSelector from '../components/ScreenSelector'
import PrototypeChat from '../proto/builder/PrototypeChat'
import { TopNav } from '../components/bridge/TopNav'
import { Sidebar } from '../components/bridge/Sidebar'

export default function PrototypeViewerPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { prototypes, removeComponentFromScreen, addComponentToScreen, updatePrototypeScreen } = usePrototypeStore()
  const [currentScreenIndex, setCurrentScreenIndex] = useState(0)
  const [editMode, setEditMode] = useState(false)
  const [chatOpen, setChatOpen] = useState(false)
  const [currentScenario, setCurrentScenario] = useState('baseline')
  
  const prototype = prototypes.find(p => p.id === id)

  useEffect(() => {
    if (!prototype) {
      navigate('/generate')
    }
  }, [prototype, navigate])

  if (!prototype) {
    return null
  }

  const currentScreen = prototype.screens[currentScreenIndex]
  const hasMermaid = !!prototype.mermaidDiagram
  const hasMultiAgent = !!prototype.pipelineState

  const getAgentIcon = (agentName: string) => {
    if (agentName.includes('Intelligence')) return <Psychology />
    if (agentName.includes('Research')) return <SearchIcon />
    if (agentName.includes('Builder')) return <Build />
    if (agentName.includes('Critique')) return <RateReview />
    return <CheckCircle />
  }

  const handleApplyPatch = (patch: any) => {
    if (!prototype || !id) {
      console.error('Cannot apply patch: prototype or id missing')
      return
    }
    
    const currentScreen = prototype.screens[currentScreenIndex]
    console.log('Current screen:', currentScreen)
    console.log('Applying patch operations:', patch.ops)
    
    // Parse the patch and apply changes
    patch.ops.forEach((op: any, opIndex: number) => {
      console.log(`Processing operation ${opIndex}:`, op)
      
      if (op.op === 'remove') {
        // Remove component by matching content or type
        const componentToRemove = currentScreen.components.find(c => {
          const matchesContent = c.content?.toLowerCase().includes(op.target?.toLowerCase())
          const matchesType = c.type === op.target
          const matchesId = c.id === op.target
          const matchesTitle = c.title?.toLowerCase().includes(op.target?.toLowerCase())
          
          return matchesContent || matchesType || matchesId || matchesTitle
        })
        
        if (componentToRemove) {
          console.log('Removing component:', componentToRemove)
          removeComponentFromScreen(id, currentScreen.id, componentToRemove.id)
        } else {
          console.warn(`No component found matching target: ${op.target}`)
          console.log('Available components:', currentScreen.components.map(c => ({ id: c.id, type: c.type, content: c.content?.substring(0, 50) })))
        }
      } else if (op.op === 'add') {
        // Add new component
        const newComponent: UIComponent = {
          id: `component-${Date.now()}-${opIndex}`,
          type: op.type || 'card',
          content: op.content || op.title || 'New Component',
          title: op.title,
          style: op.style || { margin: '20px', padding: '20px' },
          props: op.props || {}
        }
        console.log('Adding component:', newComponent)
        addComponentToScreen(id, currentScreen.id, newComponent)
      } else if (op.op === 'update') {
        // Update component properties
        const updatedComponents = currentScreen.components.map(c => {
          const matchesTarget = c.id === op.target || 
                               c.content?.toLowerCase().includes(op.target?.toLowerCase()) ||
                               c.title?.toLowerCase().includes(op.target?.toLowerCase())
          
          if (matchesTarget) {
            console.log('Updating component:', c.id, 'with:', op)
            return {
              ...c,
              ...(op.content && { content: op.content }),
              ...(op.title && { title: op.title }),
              ...(op.style && { style: { ...c.style, ...op.style } }),
              ...(op.props && { props: { ...c.props, ...op.props } })
            }
          }
          return c
        })
        
        updatePrototypeScreen(id, currentScreen.id, { components: updatedComponents })
      }
    })
    
    console.log('Patch application complete')
  }

  const scenarios = [
    { id: 'baseline', label: 'Baseline' },
    { id: 'high_volume', label: 'High Volume' },
    { id: 'empty', label: 'Empty State' },
  ]

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <TopNav />
      <Sidebar />
      
      {/* Main Content */}
      <Box sx={{ flexGrow: 1, mt: 8, ml: '240px' }}>
        {/* Toolbar */}
        <Paper elevation={0} sx={{ borderBottom: 1, borderColor: 'divider', position: 'sticky', top: 64, zIndex: 10, bgcolor: 'background.paper' }}>
        <Container maxWidth="xl" sx={{ py: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Button
                onClick={() => navigate('/generate')}
                startIcon={<ArrowBack />}
                color="inherit"
              >
                Back
              </Button>
              
              <Box sx={{ borderLeft: 1, borderColor: 'divider', pl: 2 }}>
                <Typography variant="h6" fontWeight={600}>{prototype.name}</Typography>
                <Typography variant="caption" color="text.secondary">{prototype.sourceDocument}</Typography>
              </Box>
            </Box>

            <Stack direction="row" spacing={1} alignItems="center">
              {/* Builder Tools */}
              <Stack direction="row" spacing={1}>
                <Button 
                  variant={editMode ? "contained" : "outlined"}
                  size="small"
                  startIcon={<DragIndicator />}
                  onClick={() => setEditMode(!editMode)}
                >
                  {editMode ? 'Exit Edit' : 'Edit Mode'}
                </Button>
                <Button 
                  variant={chatOpen ? "contained" : "outlined"}
                  size="small"
                  startIcon={<Chat />}
                  onClick={() => setChatOpen(!chatOpen)}
                  color="secondary"
                >
                  {chatOpen ? 'Close Chat' : 'Open Chat'}
                </Button>
              </Stack>

              {/* Scenario Switcher */}
              <Chip
                icon={<DataObject />}
                label={scenarios.find(s => s.id === currentScenario)?.label || 'Baseline'}
                onClick={(e) => {
                  // Simple menu toggle - in real version, use Menu component
                  const nextIndex = (scenarios.findIndex(s => s.id === currentScenario) + 1) % scenarios.length
                  setCurrentScenario(scenarios[nextIndex].id)
                }}
                color="secondary"
                size="small"
                sx={{ cursor: 'pointer' }}
              />

              <Box sx={{ borderLeft: 1, borderColor: 'divider', pl: 1, ml: 1 }}>
                {hasMultiAgent && prototype.pipelineState?.finalScore && (
                  <Chip 
                    label={`Quality: ${prototype.pipelineState.finalScore}/100`}
                    color={prototype.pipelineState.finalScore >= 85 ? 'success' : 'warning'}
                    size="small"
                    icon={<CheckCircle />}
                  />
                )}
                {prototype.diagramType && (
                  <Chip label={prototype.diagramType} color="primary" size="small" sx={{ ml: 1 }} />
                )}
                {prototype.confidence !== undefined && (
                  <Chip 
                    label={`${(prototype.confidence * 100).toFixed(0)}% confidence`} 
                    color={prototype.confidence >= 0.75 ? 'success' : 'warning'}
                    size="small"
                    sx={{ ml: 1 }}
                  />
                )}
              </Box>

              <Box sx={{ borderLeft: 1, borderColor: 'divider', pl: 1, ml: 1 }}>
                <Button startIcon={<Share />} color="inherit" size="small">Share</Button>
                <Button startIcon={<Download />} color="inherit" size="small">Export</Button>
              </Box>
            </Stack>
          </Box>
        </Container>
      </Paper>

      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Multi-Agent Pipeline Info */}
        {hasMultiAgent && prototype.pipelineState && (
          <Box sx={{ mb: 3 }}>
            <Alert 
              severity="info" 
              icon={<Psychology />}
              sx={{ mb: 2 }}
            >
              <Typography variant="body2" fontWeight={600}>
                🤖 Multi-Agent Pipeline Results
              </Typography>
              <Typography variant="caption">
                Generated using Document Intelligence, Research, Builder, and Critique agents with {prototype.pipelineState.critiques?.length || 0} quality loops
              </Typography>
            </Alert>

            <Accordion>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="subtitle1" fontWeight={600}>
                  Agent Activity Log & Quality Assessment
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Stack spacing={3}>
                  {/* Agent Timeline */}
                  {prototype.pipelineState.agentLogs && prototype.pipelineState.agentLogs.length > 0 && (
                    <Box>
                      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
                        Execution Timeline
                      </Typography>
                      <Stack spacing={2} sx={{ mt: 2 }}>
                        {prototype.pipelineState.agentLogs.map((log, idx) => (
                          <Box 
                            key={idx}
                            sx={{ 
                              display: 'flex', 
                              alignItems: 'start', 
                              gap: 2,
                              position: 'relative',
                              pl: 2,
                              '&::before': idx < prototype.pipelineState!.agentLogs!.length - 1 ? {
                                content: '""',
                                position: 'absolute',
                                left: '20px',
                                top: '32px',
                                bottom: '-16px',
                                width: '2px',
                                bgcolor: 'divider'
                              } : {}
                            }}
                          >
                            <Box
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: '50%',
                                bgcolor: log.confidence >= 0.85 ? 'success.main' : 'warning.main',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                flexShrink: 0,
                                color: 'white'
                              }}
                            >
                              {getAgentIcon(log.agent)}
                            </Box>
                            <Box sx={{ flex: 1, pt: 0.5 }}>
                              <Typography variant="body2" fontWeight={600}>
                                {log.agent}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" display="block">
                                {log.step}
                              </Typography>
                              <Typography variant="caption" color="text.secondary" display="block">
                                Confidence: {(log.confidence * 100).toFixed(0)}%
                              </Typography>
                            </Box>
                          </Box>
                        ))}
                      </Stack>
                    </Box>
                  )}

                  {/* Critique Reports */}
                  {prototype.pipelineState.critiques && prototype.pipelineState.critiques.length > 0 && (
                    <Box>
                      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
                        Quality Assessment Loops
                      </Typography>
                      {prototype.pipelineState.critiques.map((critique, idx) => (
                        <Paper 
                          key={idx} 
                          elevation={0}
                          sx={{ 
                            p: 2, 
                            mb: 2, 
                            border: 1, 
                            borderColor: critique.approved ? 'success.main' : 'divider',
                            bgcolor: critique.approved ? 'success.light' : 'background.paper'
                          }}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                            <Typography variant="body2" fontWeight={600}>
                              Loop {critique.loop}: {critique.approved ? '✓ APPROVED' : 'In Progress'}
                            </Typography>
                            <Chip 
                              label={`${critique.score}/100`}
                              size="small"
                              color={critique.score >= 85 ? 'success' : 'warning'}
                            />
                          </Box>
                          {critique.issues && critique.issues.length > 0 && (
                            <Box sx={{ mb: 1 }}>
                              <Typography variant="caption" color="text.secondary">Issues Found:</Typography>
                              <List dense>
                                {critique.issues.map((issue, issueIdx) => (
                                  <ListItem key={issueIdx}>
                                    <ListItemText 
                                      primary={`[${issue.severity}] ${issue.description}`}
                                      secondary={`Suggestion: ${issue.suggestion}`}
                                      primaryTypographyProps={{ variant: 'caption' }}
                                      secondaryTypographyProps={{ variant: 'caption' }}
                                    />
                                  </ListItem>
                                ))}
                              </List>
                            </Box>
                          )}
                          {critique.improvements && critique.improvements.length > 0 && (
                            <Box>
                              <Typography variant="caption" color="text.secondary">Improvements Applied:</Typography>
                              <List dense>
                                {critique.improvements.map((improvement, impIdx) => (
                                  <ListItem key={impIdx}>
                                    <CheckCircle sx={{ fontSize: 12, mr: 0.5, color: 'success.main' }} />
                                    <ListItemText 
                                      primary={improvement}
                                      primaryTypographyProps={{ variant: 'caption' }}
                                    />
                                  </ListItem>
                                ))}
                              </List>
                            </Box>
                          )}
                        </Paper>
                      ))}
                    </Box>
                  )}

                  {/* Research Findings */}
                  {prototype.pipelineState.researchFindings && (
                    <Box>
                      <Typography variant="subtitle2" gutterBottom fontWeight={600}>
                        Research Findings
                      </Typography>
                      <Paper elevation={0} sx={{ p: 2, border: 1, borderColor: 'divider' }}>
                        <Typography variant="caption" color="text.secondary">
                          Design patterns, UI components, and architectural decisions researched and applied
                        </Typography>
                      </Paper>
                    </Box>
                  )}
                </Stack>
              </AccordionDetails>
            </Accordion>
          </Box>
        )}

        {hasMermaid ? (
          // Show Mermaid Diagram
          <Stack spacing={3}>
            <Box>
              <Typography variant="h5" fontWeight={600} gutterBottom>
                {currentScreen.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {currentScreen.description}
              </Typography>
            </Box>

            {prototype.route === 'human' && (
              <Alert severity="warning" icon={<Warning />}>
                This diagram may require human review. Confidence: {((prototype.confidence || 0) * 100).toFixed(0)}%
              </Alert>
            )}

            <Paper elevation={0} sx={{ p: 4, bgcolor: 'background.paper', border: 1, borderColor: 'divider' }}>
              <MermaidViewer chart={prototype.mermaidDiagram || ''} id={prototype.id} />
            </Paper>

            {/* Notes */}
            {prototype.notes && prototype.notes.length > 0 && (
              <Paper elevation={0} sx={{ p: 3, bgcolor: 'background.paper', border: 1, borderColor: 'divider' }}>
                <Typography variant="h6" gutterBottom fontWeight={600}>
                  Notes
                </Typography>
                <List dense>
                  {prototype.notes.map((note, idx) => (
                    <ListItem key={idx}>
                      <ListItemText primary={note} />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            )}

            {/* Issues */}
            {prototype.issues && prototype.issues.length > 0 && (
              <Paper elevation={0} sx={{ p: 3, bgcolor: 'background.paper', border: 1, borderColor: 'divider' }}>
                <Typography variant="h6" gutterBottom fontWeight={600}>
                  Critic Findings
                </Typography>
                <List dense>
                  {prototype.issues.map((issue, idx) => (
                    <ListItem key={idx}>
                      <CheckCircle sx={{ mr: 1, fontSize: 16, color: 'success.main' }} />
                      <ListItemText primary={issue} />
                    </ListItem>
                  ))}
                </List>
              </Paper>
            )}
          </Stack>
        ) : (
          // Show legacy prototype viewer
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Paper elevation={0} sx={{ width: 280, p: 2, bgcolor: 'background.paper', border: 1, borderColor: 'divider', height: 'fit-content' }}>
              <ScreenSelector
                screens={prototype.screens}
                currentScreenIndex={currentScreenIndex}
                onSelectScreen={setCurrentScreenIndex}
              />
            </Paper>

            <Box sx={{ flex: 1 }}>
              <motion.div
                key={currentScreenIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h5" fontWeight={600} gutterBottom>{currentScreen.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{currentScreen.description}</Typography>
                </Box>

              <Paper 
                elevation={0}
                className="prototype-content"
                sx={{ 
                  p: 0, 
                  bgcolor: '#0F0F0F', 
                  border: 1, 
                  borderColor: 'divider',
                  borderRadius: 3,
                  overflow: 'hidden',
                  minHeight: '600px'
                }}
              >
                  <PrototypeRenderer
                    screen={currentScreen}
                    editMode={editMode}
                    onNavigate={(targetScreen) => {
                      const targetIndex = prototype.screens.findIndex(
                        s => s.id === targetScreen || s.name.toLowerCase().includes(targetScreen.toLowerCase())
                      )
                      if (targetIndex !== -1) {
                        setCurrentScreenIndex(targetIndex)
                      }
                    }}
                    onUpdateComponent={(componentId, updates) => {
                      if (!id) return
                      const updatedComponents = currentScreen.components.map(c =>
                        c.id === componentId ? { ...c, ...updates } : c
                      )
                      updatePrototypeScreen(id, currentScreen.id, { components: updatedComponents })
                    }}
                    onRemoveComponent={(componentId) => {
                      if (!id) return
                      removeComponentFromScreen(id, currentScreen.id, componentId)
                    }}
                  />
                </Paper>
              </motion.div>
            </Box>
          </Box>
        )}

        {/* Edit Mode Indicator */}
        <AnimatePresence>
          {editMode && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Alert severity="info" icon={<Edit />} sx={{ mb: 2 }}>
                <Typography variant="body2" fontWeight={600}>
                  🎨 Edit Mode Active
                </Typography>
                <Typography variant="caption">
                  Drag components to rearrange • Click to edit properties • Use chat for AI assistance
                </Typography>
              </Alert>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>

      {/* Prototype Chat */}
      <AnimatePresence>
        {chatOpen && (
          <PrototypeChat
            open={chatOpen}
            onClose={() => setChatOpen(false)}
            onApplyPatch={handleApplyPatch}
            currentRoute={`/prototype/${id}`}
          />
        )}
      </AnimatePresence>
      </Box>
    </Box>
  )
}

