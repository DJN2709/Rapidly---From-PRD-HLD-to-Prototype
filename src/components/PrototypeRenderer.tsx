import { motion } from 'framer-motion'
import React, { useEffect, useRef, useState } from 'react'
import mermaid from 'mermaid'
import { Screen, UIComponent } from '../store/prototypeStore'
import { Box, IconButton, Chip, Typography } from '@mui/material'
import { 
  DragIndicator, 
  Close, 
  Description, 
  People, 
  CheckCircle, 
  AttachMoney, 
  BarChart, 
  Storage, 
  Inbox, 
  Layers,
  FolderOpen,
  Star
} from '@mui/icons-material'

// Map icon names to MUI icons
const iconMap: { [key: string]: any } = {
  FileText: Description,
  Users: People,
  CheckSquare: CheckCircle,
  DollarSign: AttachMoney,
  BarChart2: BarChart,
  Database: Storage,
  Package: Inbox,
  Grid: Layers,
  Box: FolderOpen,
  Folder: FolderOpen,
  Layers: Layers,
  Star: Star
}

interface PrototypeRendererProps {
  screen: Screen
  onNavigate: (target: string) => void
  editMode?: boolean
  onUpdateComponent?: (componentId: string, updates: Partial<UIComponent>) => void
  onRemoveComponent?: (componentId: string) => void
}

export default function PrototypeRenderer({ screen, onNavigate, editMode = false, onUpdateComponent, onRemoveComponent }: PrototypeRendererProps) {
  const [draggedComponent, setDraggedComponent] = useState<string | null>(null)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  // Shared state for create/view functionality
  const [createdItems, setCreatedItems] = React.useState<{ [entity: string]: any[] }>({})
  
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
        fontSize: '16px',
      },
      flowchart: {
        curve: 'basis',
        padding: 20,
      },
    })
  }, [])

  const renderComponent = (component: UIComponent, index: number) => {
    const { type, content, style, props, action } = component
    
    // Check if this is a Mermaid diagram
    if (content.startsWith('MERMAID:')) {
      const mermaidCode = content.replace('MERMAID:', '')
      const MermaidDiagram = () => {
        const ref = useRef<HTMLDivElement>(null)
        
        useEffect(() => {
          const renderDiagram = async () => {
            if (ref.current) {
              try {
                ref.current.innerHTML = ''
                const uniqueId = `mermaid-${index}-${Date.now()}`
                const { svg } = await mermaid.render(uniqueId, mermaidCode)
                ref.current.innerHTML = svg
              } catch (error) {
                console.error('Mermaid render error:', error)
                ref.current.innerHTML = '<div style="color: #ff6b7a; padding: 20px;">Error rendering diagram</div>'
              }
            }
          }
          renderDiagram()
        }, [mermaidCode])
        
        return (
          <motion.div
            key={component.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            style={style}
          >
            <div 
              ref={ref} 
              style={{ 
                width: '100%', 
                display: 'flex', 
                justifyContent: 'center',
                padding: '20px'
              }} 
            />
          </motion.div>
        )
      }
      
      return <MermaidDiagram key={component.id} />
    }
    
    // Handle functional interactive components with Royalty Studio styling
    if (content.startsWith('INTERACTIVE_CARD:')) {
      const [, entity, actions] = content.split(':')
      const actionList = actions.split(',')
      const itemCount = (createdItems[entity] || []).length + (props?.initialCount || 0)
      
      // Get icon component from props
      const IconComponent = props?.icon ? iconMap[props.icon] || Layers : Layers
      
      return (
        <motion.div
          key={component.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          style={{
            ...style,
            background: props?.gradient || 'linear-gradient(135deg, rgba(93, 173, 226, 0.1) 0%, rgba(139, 123, 232, 0.1) 100%)',
            border: props?.borderColor || '1px solid rgba(93, 173, 226, 0.3)',
            cursor: action ? 'pointer' : 'default',
            position: 'relative'
          }}
          whileHover={{ scale: 1.02 }}
          className="transition-all"
          onClick={() => action && onNavigate(action.target)}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Typography variant="subtitle2" sx={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.75rem', fontWeight: 500, mb: 0.5 }}>
                {props?.title || `${entity.charAt(0).toUpperCase() + entity.slice(1)}`}
              </Typography>
              <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700, fontSize: '2.5rem', lineHeight: 1 }}>
                {itemCount.toLocaleString()}
              </Typography>
            </Box>
            <IconComponent sx={{ fontSize: 32, color: props?.iconColor || '#5DADE2', opacity: 0.8 }} />
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
            <Typography variant="caption" sx={{ color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.7rem' }}>
              {props?.subtext || `${actionList.length} actions available`}
            </Typography>
            {props?.trend && (
              <Chip
                label={props.trend}
                size="small"
                sx={{
                  bgcolor: props.trend.startsWith('+') || props.trend.toLowerCase().includes('growth') ? 'rgba(77, 212, 172, 0.2)' : 'rgba(255, 107, 122, 0.2)',
                  color: props.trend.startsWith('+') || props.trend.toLowerCase().includes('growth') ? '#4DD4AC' : '#FF6B7A',
                  border: `1px solid ${props.trend.startsWith('+') || props.trend.toLowerCase().includes('growth') ? 'rgba(77, 212, 172, 0.3)' : 'rgba(255, 107, 122, 0.3)'}`,
                  height: '20px',
                  fontSize: '0.65rem',
                  fontWeight: 600
                }}
              />
            )}
          </Box>
        </motion.div>
      )
    }
    
    if (content.startsWith('FUNCTIONAL_SEARCH:')) {
      const entity = content.split(':')[1]
      const [searchValue, setSearchValue] = React.useState('')
      
      return (
        <motion.div
          key={component.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          style={style}
        >
          <input
            type="text"
            placeholder={`Search ${entity}...`}
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            style={{
              width: '100%',
              padding: '12px',
              background: '#0f0f0f',
              border: '1px solid #2a2a2a',
              borderRadius: '8px',
              color: '#ffffff',
              fontSize: '14px'
            }}
          />
          {searchValue && (
            <div style={{ marginTop: '8px', color: '#5DADE2', fontSize: '12px' }}>
              🔍 Searching for "{searchValue}"...
            </div>
          )}
        </motion.div>
      )
    }
    
    if (content.startsWith('FUNCTIONAL_CREATE:')) {
      const entity = content.split(':')[1]
      const [showForm, setShowForm] = React.useState(false)
      const [title, setTitle] = React.useState('')
      const [description, setDescription] = React.useState('')
      
      const handleCreate = () => {
        if (!title.trim()) {
          alert('Please enter a title')
          return
        }
        
        const newItem = {
          id: Date.now(),
          name: title,
          description: description,
          status: 'Active',
          date: new Date().toISOString().split('T')[0],
          createdAt: new Date().toLocaleString()
        }
        
        // Add to shared state
        setCreatedItems(prev => ({
          ...prev,
          [entity]: [...(prev[entity] || []), newItem]
        }))
        
        // Reset form
        setTitle('')
        setDescription('')
        setShowForm(false)
        
        // Show success message
        const successMsg = document.createElement('div')
        successMsg.style.cssText = 'position: fixed; top: 20px; right: 20px; background: linear-gradient(135deg, #4dd4ac 0%, #3bb896 100%); color: white; padding: 16px 24px; border-radius: 8px; font-weight: 600; box-shadow: 0 4px 12px rgba(0,0,0,0.3); z-index: 1000; animation: slideIn 0.3s ease;'
        successMsg.textContent = `✓ ${entity.charAt(0).toUpperCase() + entity.slice(1)} created successfully!`
        document.body.appendChild(successMsg)
        setTimeout(() => successMsg.remove(), 3000)
      }
      
      return (
        <motion.div
          key={component.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          style={style}
        >
          {!showForm ? (
            <button
              onClick={() => setShowForm(true)}
              style={{
                ...style,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px'
              }}
            >
              <span style={{ fontSize: '18px' }}>+</span>
              <span>Create New {entity.charAt(0).toUpperCase() + entity.slice(1)}</span>
            </button>
          ) : (
            <div style={{ background: '#0f0f0f', padding: '20px', borderRadius: '12px', border: '1px solid #2a2a2a' }}>
              <h4 style={{ color: '#ffffff', marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>
                Create New {entity.charAt(0).toUpperCase() + entity.slice(1)}
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <input 
                  type="text" 
                  placeholder="Title..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  style={{ padding: '10px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '6px', color: '#ffffff' }}
                />
                <textarea
                  placeholder="Description..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  style={{ padding: '10px', background: '#1a1a1a', border: '1px solid #2a2a2a', borderRadius: '6px', color: '#ffffff' }}
                />
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    onClick={handleCreate}
                    style={{
                      padding: '10px 20px',
                      background: 'linear-gradient(135deg, #5DADE2 0%, #4A9BCF 100%)',
                      color: '#000000',
                      border: 'none',
                      borderRadius: '6px',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    Create
                  </button>
                  <button
                    onClick={() => {
                      setShowForm(false)
                      setTitle('')
                      setDescription('')
                    }}
                    style={{
                      padding: '10px 20px',
                      background: 'transparent',
                      color: '#5DADE2',
                      border: '1px solid #5DADE2',
                      borderRadius: '6px',
                      cursor: 'pointer'
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )
    }
    
    if (content.startsWith('FUNCTIONAL_TABLE:')) {
      const entity = content.split(':')[1]
      const sampleItems = [
        { id: 1, name: `Sample ${entity} 1`, status: 'Active', date: '2024-01-15' },
        { id: 2, name: `Sample ${entity} 2`, status: 'Pending', date: '2024-01-16' },
        { id: 3, name: `Sample ${entity} 3`, status: 'Complete', date: '2024-01-17' },
      ]
      
      // Combine sample items with created items
      const userCreatedItems = createdItems[entity] || []
      const allItems = [...userCreatedItems, ...sampleItems]
      
      return (
        <motion.div
          key={component.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          style={style}
        >
          {allItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#b0b0b0' }}>
              <div style={{ fontSize: '48px', marginBottom: '12px' }}>📋</div>
              <div>No {entity}s yet. Create one to get started!</div>
            </div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #2a2a2a' }}>
                  <th style={{ padding: '12px', textAlign: 'left', color: '#b0b0b0', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase' }}>Name</th>
                  <th style={{ padding: '12px', textAlign: 'left', color: '#b0b0b0', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'left', color: '#b0b0b0', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase' }}>Date</th>
                  <th style={{ padding: '12px', textAlign: 'left', color: '#b0b0b0', fontSize: '12px', fontWeight: '600', textTransform: 'uppercase' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {allItems.map((item, idx) => (
                  <tr key={item.id} style={{ borderBottom: '1px solid #2a2a2a', background: idx < userCreatedItems.length ? 'rgba(93, 173, 226, 0.05)' : 'transparent' }}>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ color: '#ffffff' }}>{item.name}</span>
                        {idx < userCreatedItems.length && (
                          <span style={{ 
                            fontSize: '10px', 
                            background: '#5dade2', 
                            color: '#000', 
                            padding: '2px 6px', 
                            borderRadius: '4px',
                            fontWeight: '600'
                          }}>
                            NEW
                          </span>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '12px',
                        fontWeight: '600',
                        background: item.status === 'Active' ? '#4dd4ac20' : item.status === 'Pending' ? '#ff6b7a20' : '#5dade220',
                        color: item.status === 'Active' ? '#4dd4ac' : item.status === 'Pending' ? '#ff6b7a' : '#5dade2'
                      }}>
                        {item.status}
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#b0b0b0' }}>{item.date}</td>
                    <td style={{ padding: '12px' }}>
                      <button
                        onClick={() => alert(`Editing ${item.name} (Demo)`)}
                        style={{
                          padding: '6px 12px',
                          background: 'transparent',
                          color: '#5DADE2',
                          border: '1px solid #5DADE2',
                          borderRadius: '4px',
                          fontSize: '12px',
                          cursor: 'pointer'
                        }}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {userCreatedItems.length > 0 && (
            <div style={{ 
              marginTop: '16px', 
              padding: '12px', 
              background: 'rgba(93, 173, 226, 0.1)', 
              border: '1px solid rgba(93, 173, 226, 0.3)',
              borderRadius: '8px',
              color: '#5dade2',
              fontSize: '14px',
              textAlign: 'center'
            }}>
              ✓ You've created {userCreatedItems.length} {entity}{userCreatedItems.length !== 1 ? 's' : ''}
            </div>
          )}
        </motion.div>
      )
    }
    
    if (content.startsWith('FUNCTIONAL_CALCULATOR:')) {
      const entity = content.split(':')[1]
      const [input1, setInput1] = React.useState('')
      const [input2, setInput2] = React.useState('')
      const [result, setResult] = React.useState<number | null>(null)
      
      return (
        <motion.div
          key={component.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          style={style}
        >
          <h4 style={{ color: '#ffffff', marginBottom: '16px', fontSize: '16px', fontWeight: '600' }}>
            {entity.charAt(0).toUpperCase() + entity.slice(1)} Calculator
          </h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
            <input
              type="number"
              placeholder="Input 1"
              value={input1}
              onChange={(e) => setInput1(e.target.value)}
              style={{ padding: '10px', background: '#0f0f0f', border: '1px solid #2a2a2a', borderRadius: '6px', color: '#ffffff' }}
            />
            <input
              type="number"
              placeholder="Input 2"
              value={input2}
              onChange={(e) => setInput2(e.target.value)}
              style={{ padding: '10px', background: '#0f0f0f', border: '1px solid #2a2a2a', borderRadius: '6px', color: '#ffffff' }}
            />
          </div>
          <button
            onClick={() => {
              const calc = (parseFloat(input1) || 0) + (parseFloat(input2) || 0)
              setResult(calc)
            }}
            style={{
              padding: '10px 20px',
              background: 'linear-gradient(135deg, #8B7BE8 0%, #6B5BD0 100%)',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              fontWeight: '600',
              cursor: 'pointer',
              width: '100%'
            }}
          >
            Calculate
          </button>
          {result !== null && (
            <div style={{ marginTop: '16px', padding: '16px', background: '#4dd4ac20', border: '1px solid #4dd4ac', borderRadius: '8px' }}>
              <div style={{ color: '#4dd4ac', fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>Result:</div>
              <div style={{ color: '#ffffff', fontSize: '24px', fontWeight: 'bold' }}>{result.toFixed(2)}</div>
            </div>
          )}
        </motion.div>
      )
    }
    
    if (content.startsWith('FUNCTIONAL_UPLOAD:')) {
      const entity = content.split(':')[1]
      const [files, setFiles] = React.useState<string[]>([])
      
      return (
        <motion.div
          key={component.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          style={style}
          onClick={() => {
            const filename = `${entity}-${Date.now()}.pdf`
            setFiles([...files, filename])
            alert(`File uploaded! (Demo)`)
          }}
        >
          <div style={{ textAlign: 'center', padding: '40px 20px', cursor: 'pointer' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📁</div>
            <div style={{ color: '#ffffff', fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>
              Click to Upload {entity.charAt(0).toUpperCase() + entity.slice(1)}
            </div>
            <div style={{ color: '#b0b0b0', fontSize: '12px' }}>
              Supports PDF, DOC, DOCX
            </div>
          </div>
          {files.length > 0 && (
            <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #2a2a2a' }}>
              <div style={{ color: '#b0b0b0', fontSize: '12px', marginBottom: '8px' }}>Uploaded Files:</div>
              {files.map((file, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px', background: '#0f0f0f', borderRadius: '4px', marginBottom: '4px' }}>
                  <span style={{ color: '#4dd4ac' }}>✓</span>
                  <span style={{ color: '#ffffff', fontSize: '14px' }}>{file}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )
    }

    const handleClick = () => {
      if (action?.type === 'navigate') {
        onNavigate(action.target)
      } else if (action?.type === 'submit') {
        alert('Form submitted! (Demo action)')
      } else if (action?.type === 'external') {
        window.open(action.target, '_blank')
      }
    }

    const baseMotionProps = {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.05 }
    }

    switch (type) {
      case 'navbar':
        return (
          <motion.nav
            key={component.id}
            {...baseMotionProps}
            style={style}
            className="flex items-center justify-between px-6 py-4"
          >
            <span className="text-xl font-bold">{content}</span>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-sm hover:opacity-80">Features</a>
              <a href="#" className="text-sm hover:opacity-80">About</a>
              <a href="#" className="text-sm hover:opacity-80">Contact</a>
            </div>
          </motion.nav>
        )

      case 'button':
        return (
          <motion.button
            key={component.id}
            {...baseMotionProps}
            style={style}
            onClick={handleClick}
            className="hover:opacity-90 transition-opacity cursor-pointer"
          >
            {content}
          </motion.button>
        )

      case 'input':
        return (
          <motion.input
            key={component.id}
            {...baseMotionProps}
            style={style}
            placeholder={props?.placeholder || content}
            type={props?.type || 'text'}
            className="focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        )

      case 'text':
        return (
          <motion.div
            key={component.id}
            {...baseMotionProps}
            style={style}
          >
            {content}
          </motion.div>
        )

      case 'image':
        return (
          <motion.img
            key={component.id}
            {...baseMotionProps}
            src={content}
            alt="Prototype image"
            style={style}
            className="object-cover"
          />
        )

      case 'card':
        return (
          <motion.div
            key={component.id}
            {...baseMotionProps}
            style={style}
            className="hover:opacity-90 transition-opacity"
            onClick={action ? handleClick : undefined}
          >
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
              {content}
            </div>
          </motion.div>
        )

      case 'list':
        return (
          <motion.div
            key={component.id}
            {...baseMotionProps}
            style={style}
            className="flex items-start space-x-3"
          >
            <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
            <span className="flex-1">{content}</span>
          </motion.div>
        )

      case 'form':
        return (
          <motion.form
            key={component.id}
            {...baseMotionProps}
            style={style}
            onSubmit={(e) => {
              e.preventDefault()
              handleClick()
            }}
            className="space-y-4"
          >
            {content}
          </motion.form>
        )

      default:
        return (
          <motion.div
            key={component.id}
            {...baseMotionProps}
            style={style}
          >
            {content}
          </motion.div>
        )
    }
  }

  const handleDragStart2 = (e: React.DragEvent, componentId: string) => {
    if (!editMode) return
    setDraggedComponent(componentId)
    const rect = (e.target as HTMLElement).getBoundingClientRect()
    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    })
  }

  const handleDragEnd2 = (e: React.DragEvent, componentId: string) => {
    if (!editMode || !onUpdateComponent) return
    
    const container = e.currentTarget.closest('.prototype-content')
    if (!container) return
    
    const containerRect = container.getBoundingClientRect()
    const newX = e.clientX - containerRect.left - dragOffset.x
    const newY = e.clientY - containerRect.top - dragOffset.y
    
    onUpdateComponent(componentId, {
      position: {
        x: Math.max(0, newX),
        y: Math.max(0, newY)
      }
    })
    
    setDraggedComponent(null)
  }

  return (
    <div className="min-h-[600px]" style={{ background: '#0F0F0F' }}>
      <div className="prototype-content" style={{ padding: '0' }}>
        {screen.components.map((component, index) => {
          const renderedComponent = renderComponent(component, index)
          
          // Don't wrap with edit controls if not in edit mode
          if (!editMode) return renderedComponent
          
          // Wrap with edit controls
          return (
            <Box
              key={`wrapper-${component.id}`}
              sx={{
                position: 'relative',
                border: '2px dashed',
                borderColor: 'primary.main',
                borderRadius: 1,
                padding: 1,
                cursor: 'move',
                opacity: draggedComponent === component.id ? 0.5 : 1,
                '&:hover': {
                  borderColor: 'secondary.main',
                  '& .edit-controls': {
                    opacity: 1
                  }
                }
              }}
              draggable={editMode}
              onDragStart={(e) => handleDragStart2(e, component.id)}
              onDragEnd={(e) => handleDragEnd2(e, component.id)}
            >
              {/* Edit Controls */}
              <Box
                className="edit-controls"
                sx={{
                  position: 'absolute',
                  top: -12,
                  right: -12,
                  display: 'flex',
                  gap: 0.5,
                  opacity: 0,
                  transition: 'opacity 0.2s',
                  zIndex: 10
                }}
              >
                <IconButton
                  size="small"
                  sx={{ 
                    bgcolor: 'primary.main', 
                    color: 'white',
                    '&:hover': { bgcolor: 'primary.dark' },
                    width: 24,
                    height: 24
                  }}
                >
                  <DragIndicator sx={{ fontSize: 16 }} />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => onRemoveComponent?.(component.id)}
                  sx={{ 
                    bgcolor: 'error.main', 
                    color: 'white',
                    '&:hover': { bgcolor: 'error.dark' },
                    width: 24,
                    height: 24
                  }}
                >
                  <Close sx={{ fontSize: 16 }} />
                </IconButton>
              </Box>
              {renderedComponent}
            </Box>
          )
        })}
      </div>
    </div>
  )
}

