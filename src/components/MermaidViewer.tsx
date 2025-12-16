import { useEffect, useRef } from 'react'
import { Box, CircularProgress, Alert } from '@mui/material'
import mermaid from 'mermaid'

interface MermaidViewerProps {
  chart: string
  id?: string
}

export default function MermaidViewer({ chart, id = 'mermaid' }: MermaidViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: true,
      theme: 'dark',
      themeVariables: {
        primaryColor: '#5DADE2',
        primaryTextColor: '#fff',
        primaryBorderColor: '#4A9BCF',
        lineColor: '#5DADE2',
        secondaryColor: '#8B7BE8',
        tertiaryColor: '#4DD4AC',
        background: '#1A1A1A',
        mainBkg: '#1A1A1A',
        secondBkg: '#2A2A2A',
        textColor: '#FFFFFF',
        fontSize: '14px',
      },
      flowchart: {
        curve: 'basis',
        padding: 20,
      },
      sequence: {
        diagramMarginX: 50,
        diagramMarginY: 10,
        actorMargin: 50,
        width: 150,
        height: 65,
        boxMargin: 10,
        boxTextMargin: 5,
        noteMargin: 10,
        messageMargin: 35,
      },
    })
  }, [])

  useEffect(() => {
    const renderDiagram = async () => {
      if (containerRef.current && chart) {
        try {
          containerRef.current.innerHTML = ''
          const uniqueId = `${id}-${Date.now()}`
          const { svg } = await mermaid.render(uniqueId, chart)
          containerRef.current.innerHTML = svg
        } catch (error) {
          console.error('Mermaid rendering error:', error)
          containerRef.current.innerHTML = `
            <div style="color: #ff6b7a; padding: 20px;">
              Error rendering diagram. Please check the syntax.
            </div>
          `
        }
      }
    }

    renderDiagram()
  }, [chart, id])

  if (!chart) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Box
      ref={containerRef}
      sx={{
        width: '100%',
        minHeight: 400,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        p: 3,
        '& svg': {
          maxWidth: '100%',
          height: 'auto',
        },
      }}
    />
  )
}


