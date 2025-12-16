import { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AppBar, Box, Container, Toolbar, Typography, Button } from '@mui/material'
import { FlashOn } from '@mui/icons-material'

interface LayoutProps {
  children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
  const location = useLocation()
  const isLanding = location.pathname === '/'

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppBar position="sticky" color="default" elevation={1}>
        <Container maxWidth="xl">
          <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
            <Button
              component={Link}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                textTransform: 'none',
                color: 'primary.main',
              }}
            >
              <Box
                sx={{
                  bgcolor: 'primary.main',
                  p: 0.75,
                  borderRadius: 1.5,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <FlashOn sx={{ fontSize: 20, color: 'white' }} />
              </Box>
              <Typography variant="h6" component="span" fontWeight={600}>
                Rapidly
              </Typography>
            </Button>
            
            {!isLanding && (
              <Button component={Link} to="/" color="inherit">
                Home
              </Button>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>

      <Box
        component="footer"
        sx={{
          borderTop: 1,
          borderColor: 'divider',
          py: 2,
          bgcolor: 'background.paper',
        }}
      >
        <Container maxWidth="xl">
          <Typography variant="caption" color="text.secondary" align="center" display="block">
            Internal Tool · Document Visualizer
          </Typography>
        </Container>
      </Box>
    </Box>
  )
}

