import { Screen } from '../store/prototypeStore'
import { Monitor, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'

interface ScreenSelectorProps {
  screens: Screen[]
  currentScreenIndex: number
  onSelectScreen: (index: number) => void
}

export default function ScreenSelector({ 
  screens, 
  currentScreenIndex, 
  onSelectScreen 
}: ScreenSelectorProps) {
  return (
    <div className="p-4">
      <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">
        Screens ({screens.length})
      </h3>
      
      <div className="space-y-2">
        {screens.map((screen, index) => (
          <motion.button
            key={screen.id}
            whileHover={{ x: 4 }}
            onClick={() => onSelectScreen(index)}
            className={`w-full text-left p-3 rounded-lg transition-colors ${
              currentScreenIndex === index
                ? 'bg-primary-50 border-2 border-primary-500'
                : 'hover:bg-gray-50 border-2 border-transparent'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded ${
                currentScreenIndex === index
                  ? 'bg-primary-100'
                  : 'bg-gray-100'
              }`}>
                <Monitor className={`w-4 h-4 ${
                  currentScreenIndex === index
                    ? 'text-primary-600'
                    : 'text-gray-600'
                }`} />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className={`font-medium truncate ${
                  currentScreenIndex === index
                    ? 'text-primary-900'
                    : 'text-gray-900'
                }`}>
                  {screen.name}
                </div>
                <div className="text-xs text-gray-500 truncate">
                  {screen.components.length} components
                </div>
              </div>
              
              {currentScreenIndex === index && (
                <ChevronRight className="w-4 h-4 text-primary-600" />
              )}
            </div>
          </motion.button>
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-gray-200">
        <button className="w-full btn-secondary text-sm py-2">
          + Add Screen
        </button>
      </div>
    </div>
  )
}


