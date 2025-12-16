import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { encoreTheme } from './theme/muiTheme'
import LandingPage from './pages/LandingPage'
import GeneratorPage from './pages/GeneratorPage'
import PrototypeViewerPage from './pages/PrototypeViewerPage'
import Layout from './components/Layout'

function App() {
  return (
    <ThemeProvider theme={encoreTheme}>
      <CssBaseline />
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/generate" element={<GeneratorPage />} />
            <Route path="/prototype/:id" element={<PrototypeViewerPage />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  )
}

export default App

