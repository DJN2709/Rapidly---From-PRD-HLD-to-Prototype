import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AppBar, Toolbar, Box, TextField, IconButton, Button, InputAdornment, Avatar } from '@mui/material'
import { Search, HelpOutline, Menu, FlashOn } from '@mui/icons-material'

export function TopNav() {
  const [searchOpen, setSearchOpen] = useState(false)

  return (
    <AppBar 
      position="fixed" 
      elevation={0}
      sx={{ 
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        zIndex: (theme) => theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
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
            <Box component="span" sx={{ fontSize: '1.25rem', fontWeight: 600, color: 'text.primary' }}>
              Rapidly
            </Box>
          </Button>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <TextField
            size="small"
            placeholder="Search prototypes..."
            sx={{ 
              width: 300,
              display: { xs: 'none', md: 'block' },
              '& .MuiOutlinedInput-root': {
                bgcolor: 'background.default',
              }
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search fontSize="small" />
                </InputAdornment>
              ),
            }}
          />
          
          <IconButton size="small">
            <HelpOutline />
          </IconButton>
          
          <Avatar sx={{ width: 32, height: 32, bgcolor: 'primary.main', fontSize: '0.875rem' }}>
            DK
          </Avatar>
        </Box>
      </Toolbar>
    </AppBar>
  )
}
