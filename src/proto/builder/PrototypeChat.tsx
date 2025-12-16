import { useState, useRef, useEffect } from 'react'
import { Box, TextField, IconButton, Paper, Typography, Button, Stack } from '@mui/material'
import { Send, Close, AutoAwesome, CheckCircle } from '@mui/icons-material'
import { motion } from 'framer-motion'

interface Message {
  role: 'user' | 'assistant'
  content: string
  patch?: any
}

interface PrototypeChatProps {
  open: boolean
  onClose: () => void
  onApplyPatch: (patch: any) => void
  currentRoute: string
}

export default function PrototypeChat({ open, onClose, onApplyPatch, currentRoute }: PrototypeChatProps) {
  const [message, setMessage] = useState('')
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: '👋 Hi! I can help you modify this prototype. Try:\n• "Add a table showing contracts"\n• "Change the layout to 2 columns"\n• "Make the header larger"\n• "Add a KPI card for revenue"'
    }
  ])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(scrollToBottom, [messages])

  const handleSend = async () => {
    if (!message.trim()) return

    const userMsg: Message = { role: 'user', content: message }
    setMessages(prev => [...prev, userMsg])
    setMessage('')

    // Parse user intent and generate appropriate patch
    setTimeout(() => {
      const lowerMsg = message.toLowerCase()
      let patch: any = { type: 'ui_patch', ops: [] }
      let responseText = ''

      // Remove/hide operations
      if (lowerMsg.includes("remove") || lowerMsg.includes("delete") || lowerMsg.includes("hide") || lowerMsg.includes("don't want")) {
        const target = lowerMsg.includes("task") ? "task" : 
                      lowerMsg.includes("title") ? "title" :
                      lowerMsg.includes("text") ? "text" :
                      lowerMsg.includes("card") ? "card" : "component"
        
        patch.ops.push({ op: 'remove', target })
        responseText = `I'll remove the ${target} from the prototype.`
      }
      // Add operations
      else if (lowerMsg.includes("add")) {
        const type = lowerMsg.includes("table") ? "table" :
                    lowerMsg.includes("chart") ? "chart" :
                    lowerMsg.includes("button") ? "button" : "card"
        
        patch.ops.push({ 
          op: 'add', 
          type,
          title: `New ${type.charAt(0).toUpperCase() + type.slice(1)}`,
          content: `Added based on your request`
        })
        responseText = `I'll add a new ${type} to the prototype.`
      }
      // Modify operations
      else if (lowerMsg.includes("change") || lowerMsg.includes("make") || lowerMsg.includes("update")) {
        const target = "title"
        patch.ops.push({ 
          op: 'update', 
          target,
          style: { fontSize: lowerMsg.includes("bigger") || lowerMsg.includes("larger") ? '48px' : '24px' }
        })
        responseText = `I'll update the ${target} as requested.`
      }
      else {
        responseText = `I understand you want to "${message}". Let me generate a change for that.`
        patch.ops.push({ op: 'add', type: 'card', title: 'New Feature', content: message })
      }

      const aiMsg: Message = {
        role: 'assistant',
        content: responseText,
        patch: patch.ops.length > 0 ? patch : undefined
      }
      setMessages(prev => [...prev, aiMsg])
    }, 800)
  }

  if (!open) return null

  return (
    <motion.div
      initial={{ x: 400, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: 400, opacity: 0 }}
      style={{
        position: 'fixed',
        right: 0,
        top: 128,
        bottom: 0,
        width: 400,
        zIndex: 1000,
      }}
    >
      <Paper
        elevation={8}
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          bgcolor: 'background.paper',
          borderLeft: 1,
          borderColor: 'divider',
        }}
      >
        {/* Header */}
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AutoAwesome sx={{ color: 'primary.main' }} />
            <Typography variant="h6" fontWeight={600}>Prototype Chat</Typography>
          </Box>
          <IconButton size="small" onClick={onClose}>
            <Close />
          </IconButton>
        </Box>

        {/* Messages */}
        <Box sx={{ flex: 1, overflowY: 'auto', p: 2 }}>
          <Stack spacing={2}>
            {messages.map((msg, i) => (
              <Box
                key={i}
                sx={{
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    bgcolor: msg.role === 'user' ? 'primary.main' : 'background.default',
                    color: msg.role === 'user' ? 'primary.contrastText' : 'text.primary',
                    borderRadius: 2,
                  }}
                >
                  <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap' }}>
                    {msg.content}
                  </Typography>
                  
                  {msg.patch && (
                    <Box sx={{ mt: 2, pt: 2, borderTop: 1, borderColor: 'divider' }}>
                      <Button
                        size="small"
                        variant="contained"
                        startIcon={<CheckCircle />}
                        onClick={() => {
                          console.log('Chat: Applying patch:', msg.patch)
                          onApplyPatch(msg.patch)
                          // Update message to show it was applied
                          setMessages(prev => prev.map((m, i) => 
                            i === index ? { ...m, patch: undefined, content: m.content + '\n\n✅ Changes applied!' } : m
                          ))
                        }}
                        fullWidth
                      >
                        Apply Changes
                      </Button>
                    </Box>
                  )}
                </Paper>
              </Box>
            ))}
            <div ref={messagesEndRef} />
          </Stack>
        </Box>

        {/* Input */}
        <Box sx={{ p: 2, borderTop: 1, borderColor: 'divider' }}>
          <Stack direction="row" spacing={1}>
            <TextField
              fullWidth
              placeholder="Ask me to modify the prototype..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  handleSend()
                }
              }}
              size="small"
              multiline
              maxRows={3}
            />
            <IconButton color="primary" onClick={handleSend} disabled={!message.trim()}>
              <Send />
            </IconButton>
          </Stack>
          <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
            Press Enter to send, Shift+Enter for new line
          </Typography>
        </Box>
      </Paper>
    </motion.div>
  )
}

