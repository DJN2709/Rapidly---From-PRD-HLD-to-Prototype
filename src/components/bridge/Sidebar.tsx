import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Box, Typography, Collapse, IconButton, Divider } from '@mui/material'
import { 
  Dashboard, 
  Description, 
  Folder, 
  Settings,
  ChevronLeft,
  ExpandMore,
  ExpandLess,
  Upload,
  History
} from '@mui/icons-material'

const DRAWER_WIDTH = 240

interface NavItem {
  title: string
  icon: React.ReactNode
  path: string
  children?: NavItem[]
}

const navItems: NavItem[] = [
  { title: 'Home', icon: <Dashboard />, path: '/' },
  { title: 'Generate', icon: <Upload />, path: '/generate' },
  { title: 'Recent Prototypes', icon: <History />, path: '/recent' },
  { title: 'Documents', icon: <Description />, path: '/documents' },
  { title: 'Projects', icon: <Folder />, path: '/projects' },
  { title: 'Settings', icon: <Settings />, path: '/settings' },
]

export function Sidebar() {
  const location = useLocation()
  const [collapsed, setCollapsed] = useState(false)
  const [openSections, setOpenSections] = useState<string[]>([])

  const toggleSection = (title: string) => {
    setOpenSections(prev =>
      prev.includes(title)
        ? prev.filter(t => t !== title)
        : [...prev, title]
    )
  }

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: collapsed ? 64 : DRAWER_WIDTH,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width: collapsed ? 64 : DRAWER_WIDTH,
          boxSizing: 'border-box',
          bgcolor: 'background.paper',
          borderRight: 1,
          borderColor: 'divider',
          top: 64, // Height of AppBar
          height: 'calc(100vh - 64px)',
          transition: 'width 0.2s',
        },
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <List sx={{ flex: 1, py: 2 }}>
          {navItems.map((item) => (
            <Box key={item.title}>
              <ListItem disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  selected={location.pathname === item.path}
                  onClick={() => item.children && toggleSection(item.title)}
                  sx={{
                    minHeight: 48,
                    justifyContent: collapsed ? 'center' : 'initial',
                    px: 2.5,
                    '&.Mui-selected': {
                      bgcolor: 'action.selected',
                      borderRight: 3,
                      borderColor: 'primary.main',
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: collapsed ? 0 : 3,
                      justifyContent: 'center',
                      color: location.pathname === item.path ? 'primary.main' : 'text.secondary',
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  {!collapsed && (
                    <>
                      <ListItemText 
                        primary={item.title}
                        primaryTypographyProps={{
                          fontSize: '0.875rem',
                          fontWeight: location.pathname === item.path ? 600 : 400,
                        }}
                      />
                      {item.children && (
                        openSections.includes(item.title) ? <ExpandLess /> : <ExpandMore />
                      )}
                    </>
                  )}
                </ListItemButton>
              </ListItem>

              {item.children && !collapsed && (
                <Collapse in={openSections.includes(item.title)}>
                  <List disablePadding>
                    {item.children.map((child) => (
                      <ListItemButton
                        key={child.title}
                        component={Link}
                        to={child.path}
                        sx={{ pl: 7 }}
                      >
                        <ListItemText 
                          primary={child.title}
                          primaryTypographyProps={{ fontSize: '0.8125rem' }}
                        />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </Box>
          ))}
        </List>

        <Divider />
        
        <Box sx={{ p: 1 }}>
          <IconButton
            onClick={() => setCollapsed(!collapsed)}
            sx={{ width: '100%' }}
          >
            <ChevronLeft
              sx={{
                transform: collapsed ? 'rotate(180deg)' : 'none',
                transition: 'transform 0.2s',
              }}
            />
          </IconButton>
        </Box>
      </Box>
    </Drawer>
  )
}
