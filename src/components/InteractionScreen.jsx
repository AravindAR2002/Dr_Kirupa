import { useState } from 'react'
import { motion, useAnimation, AnimatePresence } from 'framer-motion'

export default function InteractionScreen({ onNext }) {
  const [noClicks, setNoClicks] = useState(0)
  const noControls = useAnimation()
  const [isProceeding, setIsProceeding] = useState(false)
  const cinematicEase = [0.25, 1, 0.5, 1]

  const handleNoClick = async () => {
    if (noClicks < 2) {
      const randomX = (Math.random() - 0.5) * 120
      const randomY = (Math.random() - 0.5) * 80
      
      await noControls.start({
        x: randomX,
        y: randomY,
        transition: { type: "spring", stiffness: 300, damping: 25 }
      })
      setNoClicks(prev => prev + 1)
    } else {
      handleYes()
    }
  }

  const handleYes = () => {
    setIsProceeding(true)
    setTimeout(onNext, 1500) // slower, more dramatic pacing
  }

  return (
    <motion.div
      className="flex-1 flex flex-col items-center justify-center p-6 relative w-full"
      initial={{ opacity: 0, scale: 0.98, filter: "blur(15px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <motion.div 
        className="w-full max-w-sm flex flex-col items-center"
        animate={{ opacity: isProceeding ? 0 : 1, y: isProceeding ? -20 : 0 }}
        transition={{ duration: 1.2, ease: cinematicEase }}
      >
        <motion.h2 
          className="text-2xl md:text-3xl font-light text-center mb-16 text-warm-text tracking-tight"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 2, ease: cinematicEase }}
        >
          Do you want to see this message?
        </motion.h2>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full min-h-[120px] relative z-20">
          <motion.button
            onClick={handleYes}
            aria-label="Proceed to the message"
            className="w-[200px] h-14 bg-warm-text text-warm-bg rounded-full text-sm font-medium tracking-wide hover:bg-[#1A1816] transition-colors shadow-lg shadow-warm-text/10 active:scale-95 focus:outline-none flex items-center justify-center"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 1.5, ease: cinematicEase }}
          >
            Yes, proceed
          </motion.button>

          {noClicks < 2 && (
            <motion.div
              className="relative w-[200px] h-14 mt-2 sm:mt-0"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 1.5, ease: cinematicEase }}
            >
              <motion.button
                onClick={handleNoClick}
                animate={noControls}
                aria-label="Maybe later"
                className="w-full h-full bg-warm-surface text-warm-muted rounded-full text-sm font-medium hover:bg-warm-surface-hover transition-colors cursor-pointer focus:outline-none border border-warm-accent/10 flex items-center justify-center"
              >
                Maybe later
              </motion.button>
            </motion.div>
          )}
        </div>

        {/* Subtle reinforcement text */}
        <motion.div 
          className="h-10 mt-12 flex items-center justify-center relative w-full"
        >
          <AnimatePresence>
            {noClicks > 0 && (
              <motion.p 
                className="text-warm-accent text-sm font-light italic tracking-wide absolute"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, ease: cinematicEase }}
              >
                Good things shouldn't be rushed.
              </motion.p>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
