import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, FileText, Loader, CheckCircle, AlertCircle, Sparkles, X, Plus } from 'lucide-react'
import { usePrototypeStore } from '../store/prototypeStore'
import { parseDocument } from '../services/documentParser'
import { generatePrototypeFromDocument } from '../services/aiService'

export default function GeneratorPage() {
  const navigate = useNavigate()
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([])
  const [combinedDocumentText, setCombinedDocumentText] = useState<string>('')
  const [parsedInstructions, setParsedInstructions] = useState<string>('')
  const [step, setStep] = useState<'upload' | 'review-document' | 'processing' | 'generating' | 'complete'>('upload')
  const [error, setError] = useState<string | null>(null)
  
  const { addPrototype, setCurrentPrototype } = usePrototypeStore()

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (!acceptedFiles || acceptedFiles.length === 0) return

    const newFiles = [...uploadedFiles, ...acceptedFiles]
    setUploadedFiles(newFiles)
    setError(null)
    setStep('processing')

    try {
      // Parse all files and combine them
      const parsedTexts = await Promise.all(newFiles.map(file => parseDocument(file)))
      
      // Combine documents with clear separators
      const combined = parsedTexts.map((text, idx) => {
        return `\n\n=== Document ${idx + 1}: ${newFiles[idx].name} ===\n\n${text}`
      }).join('\n\n')
      
      setCombinedDocumentText(combined)
      
      // Immediately parse instructions from document
      const instructions = parseDocumentToInstructions(combined)
      setParsedInstructions(instructions)
      
      setStep('review-document')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to parse document')
      setStep('upload')
    }
  }, [uploadedFiles])

  const parseDocumentToInstructions = (text: string): string => {
    // Extract key sections and requirements
    const lines = text.split('\n').filter(line => line.trim().length > 20)
    
    // Extract concise requirements
    const requirements: string[] = []
    const entities = new Set<string>()
    const actions = new Set<string>()
    
    // Action keywords mapping
    const actionKeywords: { [key: string]: string } = {
      'create': 'Create',
      'add': 'Create',
      'new': 'Create',
      'view': 'View',
      'display': 'View',
      'show': 'View',
      'list': 'View',
      'edit': 'Edit',
      'update': 'Edit',
      'modify': 'Edit',
      'delete': 'Delete',
      'remove': 'Delete',
      'search': 'Search',
      'filter': 'Filter',
      'calculate': 'Calculate',
      'run': 'Calculate',
      'process': 'Process',
      'upload': 'Upload',
      'import': 'Import',
      'download': 'Download',
      'export': 'Export',
      'approve': 'Approve',
      'submit': 'Submit',
      'configure': 'Configure',
      'manage': 'Manage'
    }
    
    // Entity patterns
    const entityPatterns = /\b(user|contract|task|payment|report|data|file|form|calculator|check|workflow|earnings|video|content|account|system|document|configuration|entity|product|bundle|royalty|studio|megaphone|MEC|platform)\b/gi
    
    lines.forEach(line => {
      const lower = line.toLowerCase()
      
      // Extract entities
      const entityMatches = line.match(entityPatterns)
      if (entityMatches) {
        entityMatches.forEach(e => entities.add(e.toLowerCase()))
      }
      
      // Extract actions and build concise requirements
      for (const [keyword, action] of Object.entries(actionKeywords)) {
        if (lower.includes(keyword)) {
          actions.add(action)
          
          // Build concise requirement
          const entityMatch = line.match(entityPatterns)
          if (entityMatch) {
            const entity = entityMatch[0]
            const requirement = `${action} ${entity}`
            if (!requirements.some(r => r === requirement)) {
              requirements.push(requirement)
            }
          }
          break
        }
      }
    })
    
    // If no requirements extracted, generate from entities and actions
    if (requirements.length === 0 && entities.size > 0 && actions.size > 0) {
      const entityArray = Array.from(entities).slice(0, 5)
      const actionArray = Array.from(actions).slice(0, 3)
      
      entityArray.forEach(entity => {
        actionArray.forEach(action => {
          requirements.push(`${action} ${entity}`)
        })
      })
    }
    
    // Build clean, numbered requirements
    const numberedRequirements = requirements
      .slice(0, 20)
      .map((req, idx) => `${idx + 1}. ${req}`)
      .join('\n')
    
    const entityList = Array.from(entities).slice(0, 8).map(e => `• ${e.charAt(0).toUpperCase() + e.slice(1)}`).join('\n')
    const actionList = Array.from(actions).slice(0, 8).map(a => `• ${a}`).join('\n')
    
    return `# 📋 Requirements

## What the prototype should do:

${numberedRequirements || '1. View dashboard\n2. Manage data\n3. Create records\n4. Edit records\n5. Delete records\n6. Search and filter'}

---

## 🏷️ Key Entities:
${entityList || '• User\n• Data\n• Records'}

## 🎯 Actions:
${actionList || '• View\n• Create\n• Edit\n• Delete'}

---

**💡 Edit the numbered list above to define exactly what your prototype should include.**`
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt'],
      'text/markdown': ['.md'],
      'application/pdf': ['.pdf'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx']
    },
    multiple: true // Enable multiple file uploads
  })

  const handleRemoveFile = async (index: number) => {
    const newFiles = uploadedFiles.filter((_, idx) => idx !== index)
    setUploadedFiles(newFiles)
    
    if (newFiles.length === 0) {
      setCombinedDocumentText('')
    } else {
      // Re-parse remaining files
      try {
        const parsedTexts = await Promise.all(newFiles.map(file => parseDocument(file)))
        const combined = parsedTexts.map((text, idx) => {
          return `\n\n=== Document ${idx + 1}: ${newFiles[idx].name} ===\n\n${text}`
        }).join('\n\n')
        setCombinedDocumentText(combined)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to reparse documents')
      }
    }
  }


  const handleGenerate = async () => {
    if (!parsedInstructions || parsedInstructions.trim().length === 0) {
      setError('Please provide requirements before generating.')
      return
    }

    setError(null)
    setStep('generating')

    try {
      const fileName = uploadedFiles.length === 1 
        ? uploadedFiles[0].name 
        : `${uploadedFiles.length} documents combined`
      
      // Use ONLY the parsed and edited instructions
      const prototype = await generatePrototypeFromDocument(parsedInstructions, fileName)
      addPrototype(prototype)
      setCurrentPrototype(prototype)
      setStep('complete')
      
      setTimeout(() => {
        navigate(`/prototype/${prototype.id}`)
      }, 1500)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate prototype')
      setStep('review-document')
    }
  }

  return (
    <div className="min-h-[calc(100vh-128px)] bg-gray-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl font-bold mb-3 text-white">Visualize Your Documents</h1>
          <p className="text-base text-gray-400">
            Upload one or more PRDs, HLDs, or design docs to generate an interactive prototype
          </p>
          <p className="text-sm text-cyan-400 mt-2">
            💡 Upload multiple documents to see the complete picture
          </p>
        </motion.div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-12">
          <div className="flex items-center space-x-4">
            <div className={`flex items-center space-x-2 ${step === 'upload' ? 'text-cyan-400' : 'text-gray-500'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                uploadedFiles.length > 0 ? 'bg-green-500 text-white' : 'bg-gray-800 border border-gray-700'
              }`}>
                {uploadedFiles.length > 0 ? '✓' : '1'}
              </div>
              <span className="font-medium">Upload</span>
            </div>
            
            <div className="w-16 h-0.5 bg-gray-800"></div>
            
            <div className={`flex items-center space-x-2 ${step === 'generating' ? 'text-cyan-400' : 'text-gray-500'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step === 'generating' || step === 'complete' ? 'bg-cyan-500 text-black' : 'bg-gray-800 border border-gray-700'
              }`}>
                {step === 'complete' ? '✓' : '2'}
              </div>
              <span className="font-medium">Generate</span>
            </div>
            
            <div className="w-16 h-0.5 bg-gray-800"></div>
            
            <div className={`flex items-center space-x-2 ${step === 'complete' ? 'text-green-400' : 'text-gray-500'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                step === 'complete' ? 'bg-green-500 text-white' : 'bg-gray-800 border border-gray-700'
              }`}>
                {step === 'complete' ? '✓' : '3'}
              </div>
              <span className="font-medium">View</span>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-gray-900 rounded-xl shadow-none border border-gray-800 p-6">
          <AnimatePresence mode="wait">
            {/* Document Review Step */}
            {step === 'review-document' && (
              <motion.div
                key="review-document"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="bg-gray-900 rounded-2xl shadow-2xl p-6 border border-gray-800">
                  <h2 className="text-2xl font-bold text-white mb-4">Review & Edit Requirements</h2>
                  <p className="text-gray-400 mb-6">
                    Edit the parsed requirements below. These will be used to generate your prototype.
                  </p>

                  {/* Full-width parsed requirements editor */}
                  <div>
                    <label className="block text-sm font-medium text-cyan-400 mb-2 flex items-center gap-2">
                      <Sparkles className="w-4 h-4" />
                      Requirements (Edit to customize your prototype)
                    </label>
                    <textarea
                      value={parsedInstructions}
                      onChange={(e) => setParsedInstructions(e.target.value)}
                      className="w-full h-[500px] p-4 bg-gray-950 border border-cyan-500/50 rounded-lg text-white text-sm resize-none focus:outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 font-mono"
                      placeholder="Requirements will appear here..."
                    />
                    <div className="flex justify-between items-center mt-2">
                      <p className="text-xs text-gray-500">
                        💡 Edit the numbered list to define exactly what your prototype should include
                      </p>
                      <p className="text-xs text-gray-600">
                        {parsedInstructions.length} characters
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 bg-gray-900 rounded-lg p-4 border border-gray-800">
                  <button
                    onClick={() => {
                      setStep('upload')
                      setCombinedDocumentText('')
                      setParsedInstructions('')
                      setUploadedFiles([])
                    }}
                    className="px-6 py-3 bg-gray-800 text-white font-semibold rounded-lg hover:bg-gray-700 transition-all duration-200"
                  >
                    ← Back to Upload
                  </button>
                  <button
                    onClick={handleGenerate}
                    disabled={!parsedInstructions || parsedInstructions.trim().length === 0}
                    className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-500 to-cyan-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-cyan-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>Generate Prototype from Requirements →</span>
                  </button>
                </div>
              </motion.div>
            )}


            {step === 'upload' && (
              <motion.div
                key="upload"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-colors ${
                    isDragActive
                      ? 'border-cyan-500 bg-cyan-950/20'
                      : uploadedFiles.length > 0
                      ? 'border-green-500 bg-green-950/20'
                      : 'border-gray-700 hover:border-cyan-500 bg-gray-900/50'
                  }`}
                >
                  <input {...getInputProps()} />
                  
                  {uploadedFiles.length > 0 ? (
                    <div className="space-y-4">
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
                      <div>
                        <p className="text-lg font-semibold text-white">
                          {uploadedFiles.length} document{uploadedFiles.length > 1 ? 's' : ''} uploaded
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                          Click or drag to add more files
                        </p>
                      </div>
                      <div className="flex items-center justify-center gap-2">
                        <Plus className="w-4 h-4 text-cyan-400" />
                        <span className="text-sm text-cyan-400">Add more documents</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <Upload className="w-16 h-16 text-gray-500 mx-auto" />
                      <div>
                        <p className="text-lg font-semibold text-white">
                          {isDragActive ? 'Drop your files here' : 'Drag & drop your documents'}
                        </p>
                        <p className="text-sm text-gray-400 mt-1">
                          or click to browse (multiple files supported)
                        </p>
                      </div>
                      <div className="flex items-center justify-center space-x-4 text-sm text-gray-400">
                        <span className="flex items-center space-x-1">
                          <FileText className="w-4 h-4" />
                          <span>.txt</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <FileText className="w-4 h-4" />
                          <span>.md</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <FileText className="w-4 h-4" />
                          <span>.docx</span>
                        </span>
                        <span className="flex items-center space-x-1">
                          <FileText className="w-4 h-4" />
                          <span>.pdf</span>
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Display uploaded files */}
                {uploadedFiles.length > 0 && (
                  <div className="mt-6 space-y-2">
                    <h3 className="text-sm font-semibold text-white mb-3">Uploaded Documents:</h3>
                    {uploadedFiles.map((file, idx) => (
                      <div 
                        key={idx}
                        className="flex items-center justify-between bg-gray-950 rounded-lg p-3 border border-gray-800"
                      >
                        <div className="flex items-center space-x-3">
                          <FileText className="w-5 h-5 text-cyan-400" />
                          <div>
                            <p className="text-sm font-medium text-white">{file.name}</p>
                            <p className="text-xs text-gray-400">
                              {(file.size / 1024).toFixed(2)} KB
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            handleRemoveFile(idx)
                          }}
                          className="text-red-400 hover:text-red-300 p-1"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {error && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start space-x-2">
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    <p className="text-sm text-red-800">{error}</p>
                  </div>
                )}

                {combinedDocumentText && (
                  <div className="mt-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-white">Combined Preview</h3>
                      <span className="text-sm text-gray-400">
                        {combinedDocumentText.length} characters
                      </span>
                    </div>
                    <div className="bg-gray-950 rounded-lg p-4 max-h-48 overflow-y-auto text-sm text-gray-300 font-mono border border-gray-800">
                      {combinedDocumentText.substring(0, 500)}...
                    </div>
                  </div>
                )}

                {uploadedFiles.length > 0 && combinedDocumentText && (
                  <button
                    onClick={() => setStep('review-document')}
                    className="btn-primary w-full mt-6 py-3"
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <Sparkles className="w-5 h-5" />
                      <span>
                        Review & Continue →
                        {uploadedFiles.length > 1 && ` (${uploadedFiles.length} Documents)`}
                      </span>
                    </span>
                  </button>
                )}
              </motion.div>
            )}

            {(step === 'processing' || step === 'generating') && (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <Loader className="w-16 h-16 text-cyan-400 mx-auto animate-spin" />
                <h3 className="text-xl font-semibold mt-6 mb-2 text-white">
                  {step === 'processing' ? 'Processing Documents...' : 'Generating Interactive Prototype...'}
                </h3>
                <p className="text-gray-400">
                  {step === 'processing' 
                    ? `Extracting content from ${uploadedFiles.length} document${uploadedFiles.length > 1 ? 's' : ''}...`
                    : 'Analyzing requirements and creating functional prototype...'
                  }
                </p>
                <div className="mt-8 max-w-xs mx-auto">
                  <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-cyan-500"
                      initial={{ width: '0%' }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3, ease: 'easeInOut' }}
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {step === 'complete' && (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-12"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                >
                  <CheckCircle className="w-20 h-20 text-green-500 mx-auto" />
                </motion.div>
                <h3 className="text-2xl font-bold mt-6 mb-2 text-white">Prototype Ready!</h3>
                <p className="text-gray-400">
                  Your interactive prototype has been generated successfully
                </p>
                <div className="mt-6 text-sm text-gray-500">
                  Redirecting to prototype viewer...
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Example Section */}
        {step === 'upload' && uploadedFiles.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-8 text-center"
          >
            <button
              onClick={async () => {
                const exampleText = `Task Management System - Requirements

Requirements:
- Users can create new tasks with title, description, and priority
- Users can view all tasks in a list format
- Users can filter tasks by status and priority
- Users can edit existing task details
- Users can delete tasks they created
- Users can search for tasks by keyword
- System calculates task completion metrics
- Users can upload attachments to tasks
- Users can configure notification preferences

UI Mockups:
- Dashboard shows task summary cards with counts
- Task list displays in a table with sortable columns
- Create task form includes all required fields
- Task detail modal shows full information
- Settings page has configuration options`
                
                const blob = new Blob([exampleText], { type: 'text/plain' })
                const file = new File([blob], 'example-requirements.txt', { type: 'text/plain' })
                
                setUploadedFiles([file])
                const text = await parseDocument(file)
                setCombinedDocumentText(`\n\n=== Document 1: ${file.name} ===\n\n${text}`)
              }}
              className="text-sm text-cyan-400 hover:text-cyan-300 underline"
            >
              Load example with requirements & UI mockups
            </button>
          </motion.div>
        )}
      </div>
    </div>
  )
}
