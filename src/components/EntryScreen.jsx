import { motion } from 'framer-motion'
import { useState } from 'react'

export default function EntryScreen({ onNext }) {
  const [isExpanding, setIsExpanding] = useState(false)

  const handleTap = () => {
    setIsExpanding(true)
    setTimeout(onNext, 1200) // Much slower dramatic transition
  }

  // Cinematic easing
  const cinematicEase = [0.25, 1, 0.5, 1]

  return (
    <motion.div
      className="flex-1 flex flex-col items-center justify-center p-6 relative overflow-visible w-full h-full"
      exit={{ opacity: 0, filter: "blur(25px)" }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <motion.p 
        className="text-lg md:text-xl font-light tracking-wide text-warm-muted absolute top-1/4 text-center w-full"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: isExpanding ? 0 : 1 }}
        transition={{ delay: 1, duration: 2.5, ease: cinematicEase }}
      >
        This is not just a message...
      </motion.p>
      
      {/* Drifting interactive soft element - using semantic button for a11y */}
      <motion.button
        onClick={handleTap}
        onKeyDown={(e) => e.key === 'Enter' && handleTap()}
        aria-label="Reveal the message"
        className="w-40 h-40 md:w-48 md:h-48 rounded-full bg-warm-surface shadow-[0_20px_60px_-15px_rgba(184,150,117,0.15)] cursor-pointer flex items-center justify-center relative z-20 border border-warm-accent/10 focus:outline-none"
        animate={
          isExpanding ? { 
            scale: 25, 
            opacity: 0,
            backgroundColor: '#FCFBF8',
            boxShadow: 'none'
          } : {
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0]
          }
        }
        transition={
          isExpanding 
            ? { duration: 1.2, ease: cinematicEase }
            : { duration: 6, ease: "easeInOut", repeat: Infinity }
        }
        whileHover={!isExpanding ? { scale: 1.05 } : {}}
        whileTap={!isExpanding ? { scale: 0.95 } : {}}
      >
        <motion.span 
          className="text-[10px] md:text-xs uppercase tracking-[0.3em] text-warm-muted/70 font-medium"
          animate={{ opacity: isExpanding ? 0 : [0.3, 0.8, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          Hold to open
        </motion.span>
      </motion.button>
    </motion.div>
  )
}
