import { useState, useRef } from 'react'
import { AnimatePresence } from 'framer-motion'
import EntryScreen from './components/EntryScreen'
import InteractionScreen from './components/InteractionScreen'
import StoryReveal from './components/StoryReveal'
import FinalScreen from './components/FinalScreen'
import FullMessage from './components/FullMessage'

function App() {
  const [currentScreen, setCurrentScreen] = useState('entry')
  const isTransitioningApp = useRef(false)

  const handleSetScreen = (screen) => {
    if (isTransitioningApp.current) return;
    isTransitioningApp.current = true;
    setCurrentScreen(screen);
    // 1500ms safety window prevents multi-tapping advancing stages repeatedly
    setTimeout(() => { isTransitioningApp.current = false }, 1500)
  }

  return (
    <div className="w-full flex justify-center selection:bg-warm-accent/20">
      <div className="w-full max-w-md h-[100dvh] bg-warm-bg flex flex-col items-center justify-center overflow-hidden relative shadow-[0_0_100px_rgba(45,41,38,0.02)]">
        
        <AnimatePresence mode="wait">
          {currentScreen === 'entry' && (
            <EntryScreen key="entry" onNext={() => handleSetScreen('interaction')} />
          )}
          {currentScreen === 'interaction' && (
            <InteractionScreen key="interaction" onNext={() => handleSetScreen('story')} />
          )}
          {currentScreen === 'story' && (
            <StoryReveal key="story" onNext={() => handleSetScreen('final')} />
          )}
          {currentScreen === 'final' && (
            <FinalScreen key="final" onNext={() => handleSetScreen('full')} />
          )}
        </AnimatePresence>

      </div>
        
      {currentScreen === 'full' && (
        <div className="absolute inset-0 bg-warm-bg z-50 overflow-y-auto">
          <FullMessage />
        </div>
      )}
    </div>
  )
}

export default App
