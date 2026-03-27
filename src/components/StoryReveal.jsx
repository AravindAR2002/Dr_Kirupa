import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion'
import imgSmiling from '../../All smiling.png'

const cinematicEase = [0.25, 1, 0.5, 1]

export default function StoryReveal({ onNext }) {
  const [currentMoment, setCurrentMoment] = useState(0)
  const isTransitioning = useRef(false)

  const handleNext = () => {
    if (isTransitioning.current) return;
    isTransitioning.current = true;
    setTimeout(() => { isTransitioning.current = false }, 1000);

    if (currentMoment < 6) setCurrentMoment(prev => prev + 1)
    else onNext()
  }

  const moments = [
    <MomentOpening key="m0" onComplete={handleNext} />,
    <MomentBlurGame key="m1" onComplete={handleNext} />,
    <MomentStructureGame key="m2" onComplete={handleNext} />,
    <MomentPolishGame key="m3" onComplete={handleNext} />,
    <MomentBalanceGame key="m4" onComplete={handleNext} />,
    <MomentGlowGame key="m5" onComplete={handleNext} />,
    <MomentPhoto1 key="m6" onComplete={handleNext} />
  ]

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-6 bg-warm-bg w-full h-full relative overflow-hidden">
      <AnimatePresence mode="wait">
        {moments[currentMoment]}
      </AnimatePresence>
    </div>
  )
}

// ---------------------------------------------------------
// MOMENT 0: Opening
// ---------------------------------------------------------
function MomentOpening({ onComplete }) {
  const text = "To the best mentor in the world,"
  const [displayText, setDisplayText] = useState('')

  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
      setDisplayText(text.slice(0, i + 1))
      i++
      if (i === text.length) clearInterval(timer)
    }, 85)
    return () => clearInterval(timer)
  }, [])

  return (
    <motion.button
      className="flex flex-col items-center justify-center h-full w-full text-center max-w-lg cursor-pointer focus:outline-none touch-manipulation"
      onClick={onComplete}
      aria-label="Continue to message"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <h2 className="text-2xl md:text-3xl font-light text-warm-text tracking-wide min-h-[40px] px-4">
        {displayText}
        <motion.span 
          animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 1, ease: cinematicEase }}
          className="inline-block w-[2px] h-[1em] bg-warm-accent/50 ml-1 align-middle"
        />
      </h2>
      {displayText.length === text.length && (
        <motion.div 
          className="mt-16 h-10"
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.5, duration: 1.5, ease: cinematicEase }}
        >
          <p className="text-xs text-warm-muted uppercase tracking-[0.2em] animate-pulse">
            Tap to continue
          </p>
        </motion.div>
      )}
    </motion.button>
  )
}

// ---------------------------------------------------------
// MOMENT 1: Blur to Clarity (The Lens Slider)
// ---------------------------------------------------------
function MomentBlurGame({ onComplete }) {
  const [isFocused, setIsFocused] = useState(false)
  const x = useMotionValue(0)
  
  const blurValue = useTransform(x, [0, 100, 200], [20, 0, 20])
  const opacityValue = useTransform(x, [0, 100, 200], [0.1, 1, 0.1])
  const dynamicFilter = useTransform(blurValue, v => `blur(${v}px)`)
  
  useEffect(() => {
    let timeout;
    const unsubscribe = x.on("change", (latest) => {
      if (!isFocused && latest > 90 && latest < 110) {
        clearTimeout(timeout)
        timeout = setTimeout(() => {
          setIsFocused(true)
          window.navigator?.vibrate?.(50)
        }, 800)
      } else {
        clearTimeout(timeout)
      }
    })
    return () => {
      unsubscribe()
      clearTimeout(timeout)
    }
  }, [x, isFocused])

  return (
    <motion.div
      className="flex flex-col items-center justify-center w-full max-w-xl text-center px-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: "blur(15px)" }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <motion.div
        className="p-4 md:p-8 rounded-3xl w-full"
        style={!isFocused ? { filter: dynamicFilter, opacity: opacityValue } : {}}
        animate={isFocused ? { filter: "blur(0px)", opacity: 1, scale: 1.05 } : {}}
        transition={{ duration: 1, ease: cinematicEase }}
      >
        <p className="text-xl md:text-3xl font-light leading-relaxed text-warm-text pointer-events-none select-none">
          Not just taught for exams, but gaining real-world knowledge used every day.
        </p>
      </motion.div>
      
      <motion.div className="flex flex-col items-center w-full mt-12" layout>
        {!isFocused ? (
          <motion.div className="flex flex-col items-center w-full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} exit={{ opacity: 0 }}>
            <p className="text-xs text-warm-muted uppercase tracking-[0.2em] mb-6 animate-pulse">
              Slide to focus
            </p>
            <div className="w-[200px] h-[2px] bg-warm-accent/20 relative rounded-full flex items-center">
              <div className="absolute left-1/2 -ml-[10px] w-[20px] h-[4px] bg-warm-accent/30 rounded-full" />
              <motion.div
                drag="x"
                dragConstraints={{ left: 0, right: 200 }}
                dragElastic={0}
                dragMomentum={false}
                style={{ x }}
                className="w-8 h-8 bg-warm-text rounded-full shadow-md cursor-grab active:cursor-grabbing absolute -left-4 touch-none"
              />
            </div>
          </motion.div>
        ) : (
          <motion.button 
            onClick={onComplete} 
            className="px-8 py-4 bg-warm-surface border border-warm-accent/20 rounded-full text-warm-text text-sm hover:bg-warm-surface-hover transition-colors shadow-sm focus:outline-none"
            initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, ease: cinematicEase }}
          >
            Continue
          </motion.button>
        )}
      </motion.div>
    </motion.div>
  )
}

// ---------------------------------------------------------
// MOMENT 2: Scattered to Structured (The Missing Piece)
// ---------------------------------------------------------
function MomentStructureGame({ onComplete }) {
  const [isPlaced, setIsPlaced] = useState(false)
  const targetRef = useRef(null)
  const pieceRef = useRef(null)

  const handleDragEnd = () => {
    if (!targetRef.current || !pieceRef.current) return;
    
    // Use center-to-center bounding box distance for perfectly robust hit detection
    const targetRect = targetRef.current.getBoundingClientRect()
    const pieceRect = pieceRef.current.getBoundingClientRect()
    
    const targetCenterX = targetRect.left + targetRect.width / 2
    const targetCenterY = targetRect.top + targetRect.height / 2
    
    const pieceCenterX = pieceRect.left + pieceRect.width / 2
    const pieceCenterY = pieceRect.top + pieceRect.height / 2

    // Extremely generous padding to avoid "magnet repel" effect
    if (Math.abs(pieceCenterX - targetCenterX) < 60 && Math.abs(pieceCenterY - targetCenterY) < 60) {
      setIsPlaced(true)
      window.navigator?.vibrate?.(100)
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center justify-center p-4 w-full max-w-md text-center max-h-screen"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <motion.div className="w-[120px] h-[120px] relative" animate={isPlaced ? { scale: 0.7, opacity: 0.3 } : {}}>
        <div className="grid grid-cols-3 grid-rows-3 gap-6 w-full h-full p-2 place-items-center relative z-0">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="w-3 h-3 flex items-center justify-center">
              {i === 4 ? (
                <div ref={targetRef} className="w-full h-full rounded-full border border-warm-accent/30 border-dashed flex items-center justify-center relative">
                  {isPlaced && (
                    <motion.div layoutId="missing-piece" className="w-full h-full bg-warm-accent opacity-40 rounded-full absolute" />
                  )}
                </div>
              ) : (
                <div className="w-full h-full bg-warm-accent rounded-full opacity-40" />
              )}
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div className="flex flex-col items-center justify-center w-full mt-10" animate={{ opacity: 1 }} transition={{ duration: 1.5 }} layout>
        {isPlaced ? (
          <motion.div className="space-y-8 flex flex-col items-center w-full" initial={{opacity:0}} animate={{opacity:1}}>
            <p className="text-xl md:text-3xl font-light leading-relaxed text-warm-text">
              Learning to think like a researcher, creating order from chaos.
            </p>
            <button onClick={onComplete} className="px-8 py-3 bg-warm-surface border border-warm-accent/20 rounded-full text-warm-text text-sm hover:bg-warm-surface-hover transition-colors focus:outline-none">
              Continue
            </button>
          </motion.div>
        ) : (
          <motion.div className="flex flex-col items-center relative h-[150px] w-full mt-4" exit={{opacity:0}}>
             <p className="text-xs text-warm-muted uppercase tracking-[0.2em] mb-8 animate-pulse">
               Drag the missing piece into order
             </p>
             <motion.div
               ref={pieceRef}
               layoutId="missing-piece"
               drag
               dragConstraints={{ left: -100, right: 100, top: -200, bottom: 50 }}
               dragElastic={0.4}
               dragSnapToOrigin={true}
               onDragEnd={handleDragEnd}
               initial={{ rotate: 0 }}
               animate={{ rotate: 360 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="w-16 h-16 flex items-center justify-center bg-transparent cursor-grab active:cursor-grabbing touch-none relative z-10"
             >
               <div className="w-4 h-4 rounded-full bg-warm-text" />
             </motion.div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}

// ---------------------------------------------------------
// MOMENT 3: Rough to Polished (Tap to Chisel)
// ---------------------------------------------------------
function MomentPolishGame({ onComplete }) {
  const [hits, setHits] = useState(0)
  const maxHits = 4
  const isPolished = hits >= maxHits

  const handleTap = () => {
    if (!isPolished) {
      setHits(h => h + 1)
      window.navigator?.vibrate?.([20, 20])
    }
  }

  // A chaotic polygon path for the rough unpolished stone
  const roughShape = "polygon(34% 4%, 81% 16%, 99% 46%, 86% 90%, 25% 98%, 3% 62%, 5% 26%)"
  // A perfect circle
  const polishedShape = "circle(50% at 50% 50%)"

  return (
    <motion.div
      className="flex flex-col items-center justify-center w-full max-w-md text-center p-4"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: "blur(15px)" }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <motion.div animate={isPolished ? { scale: 0.6, opacity: 0.8, marginBottom: 0 } : { marginBottom: '2rem' }}>
        <motion.button
          className="w-32 h-32 md:w-36 md:h-36 bg-warm-text flex items-center justify-center shadow-lg focus:outline-none touch-none relative"
          onClick={handleTap}
          aria-label="Tap to chisel and polish"
          style={{ clipPath: isPolished ? polishedShape : roughShape }}
          initial={{ rotate: 0, scale: 1 }}
          animate={isPolished 
            ? { backgroundColor: "#B89675", scale: 0.9, rotate: 360, clipPath: polishedShape } 
            : { scale: 1 + (hits * 0.05), rotate: hits * -15 }
          }
          transition={isPolished ? { duration: 1.5, ease: cinematicEase } : { type: "spring", stiffness: 400, damping: 10 }}
        >
          {/* Subtle crack lines that appear as you tap */}
          {!isPolished && hits > 0 && (
             <motion.div 
               className="absolute inset-0 bg-[url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" opacity=\"0.15\" stroke=\"%23FCFBF8\" stroke-width=\"1\" fill=\"none\"><path d=\"M20,20 Q40,50 80,80 M80,20 Q60,50 20,80\"/></svg>')] opacity-50 block" 
               initial={{ opacity: 0 }}
               animate={{ opacity: hits * 0.25 }}
             />
          )}
        </motion.button>
      </motion.div>

      <motion.div className="flex flex-col items-center justify-center w-full mt-8" animate={{ opacity: 1 }} transition={{ duration: 1.5 }} layout>
        {isPolished ? (
          <motion.div className="space-y-8 flex flex-col items-center w-full" initial={{opacity:0}} animate={{opacity:1}}>
            <p className="text-xl md:text-3xl font-light leading-relaxed text-warm-text">
              Inspired by your standard of work; a mindset of quality in everything I do.
            </p>
            <button onClick={onComplete} className="px-8 py-3 bg-warm-surface border border-warm-accent/20 rounded-full text-warm-text text-sm hover:bg-warm-surface-hover transition-colors focus:outline-none">
              Continue
            </button>
          </motion.div>
        ) : (
          <p className="text-xs text-warm-muted uppercase tracking-[0.2em] animate-pulse pointer-events-none mt-2">
            Tap the stone to polish
          </p>
        )}
      </motion.div>
    </motion.div>
  )
}

// ---------------------------------------------------------
// MOMENT 4: Chaotic to Synchronized (The Lever & Wedge)
// ---------------------------------------------------------
function MomentBalanceGame({ onComplete }) {
  const [isBalanced, setIsBalanced] = useState(false)
  const leftZoneRef = useRef(null)
  const weightRef = useRef(null)

  const handleDragEnd = () => {
    if (!leftZoneRef.current || !weightRef.current) return;
    
    // Robust center hitbox check
    const targetRect = leftZoneRef.current.getBoundingClientRect()
    const weightRect = weightRef.current.getBoundingClientRect()
    
    const targetCenterX = targetRect.left + targetRect.width / 2
    const targetCenterY = targetRect.top + targetRect.height / 2
    
    const weightCenterX = weightRect.left + weightRect.width / 2
    const weightCenterY = weightRect.top + weightRect.height / 2

    // Huge margin of error for mobile friendliness
    if (Math.abs(weightCenterX - targetCenterX) < 70 && Math.abs(weightCenterY - targetCenterY) < 70) {
      setIsBalanced(true)
      window.navigator?.vibrate?.(100)
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center justify-center p-4 w-full max-w-md text-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <motion.div className="w-full flex flex-col items-center h-32 relative" animate={isBalanced ? { scale: 0.7, opacity: 0.5 } : {}}>
        <div className="w-full h-full flex flex-col items-center justify-end relative">
          <motion.div 
            className="w-full h-2 bg-warm-accent/60 rounded-full relative z-10 flex justify-between px-2 items-center"
            initial={{ rotate: 15 }}
            animate={{ rotate: isBalanced ? 0 : 15 }}
            transition={{ type: "spring", stiffness: 100, damping: 15 }}
            style={{ originX: 0.5, originY: 0.5 }}
          >
            <div className="w-8 h-8 bg-warm-text rounded-md absolute right-4 -top-8 flex items-center justify-center">
              <span className="text-[10px] text-warm-bg font-bold">10kg</span>
            </div>

            <div 
              ref={leftZoneRef} 
              className="w-10 h-10 border border-warm-accent/40 border-dashed rounded-md absolute left-4 -top-9 flex items-center justify-center relative z-0"
            >
              {isBalanced && (
                 <motion.div layoutId="weight-block" className="w-8 h-8 bg-warm-text rounded-md flex items-center justify-center shadow-lg absolute">
                   <span className="text-[10px] text-warm-bg font-bold">10kg</span>
                 </motion.div>
              )}
            </div>
          </motion.div>
          <div className="border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[30px] border-b-warm-text mt-[-1px] z-0" />
        </div>
      </motion.div>

      <motion.div className="flex flex-col items-center justify-center w-full mt-10 z-10" animate={{ opacity: 1 }} transition={{ duration: 1.5 }} layout>
        {isBalanced ? (
          <motion.div className="space-y-8 flex flex-col items-center" initial={{opacity:0}} animate={{opacity:1}}>
            <p className="text-xl md:text-3xl font-light leading-relaxed text-warm-text">
              A coordinator, a teacher, a mentor. Managing everything with true balance.
            </p>
            <button onClick={onComplete} className="px-8 py-3 bg-warm-surface border border-warm-accent/20 rounded-full text-warm-text text-sm hover:bg-warm-surface-hover transition-colors focus:outline-none">
              Continue
            </button>
          </motion.div>
        ) : (
          <motion.div className="flex flex-col items-center relative h-[150px] w-full mt-4" exit={{opacity:0}}>
            <p className="text-xs text-warm-muted uppercase tracking-[0.2em] mb-8 animate-pulse">
              Drag the weight to balance
            </p>
            <motion.div
              ref={weightRef}
              layoutId="weight-block"
              drag
              dragConstraints={{ left: -150, right: 150, top: -200, bottom: 50 }}
              dragElastic={0.4}
              dragSnapToOrigin={true}
              onDragEnd={handleDragEnd}
              className="w-16 h-16 flex items-center justify-center cursor-grab active:cursor-grabbing touch-none z-10 relative"
            >
              <div className="w-8 h-8 bg-warm-text rounded-md flex items-center justify-center shadow-lg">
                <span className="text-[10px] text-warm-bg font-bold">10kg</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  )
}

// ---------------------------------------------------------
// MOMENT 5: Seed to Glow (The Alignment)
// ---------------------------------------------------------
function AlignmentSlider({ label, isLocked, onLock }) {
  const x = useMotionValue(0)
  const bgScaleX = useTransform(x, [0, 208], [0, 1])

  useEffect(() => {
    if (isLocked) return;
    const unsubscribe = x.on("change", (latest) => {
      // Out of 208px track constraint, lock it when dragged past 160px
      if (latest > 160) {
        onLock()
      }
    })
    return () => unsubscribe()
  }, [x, isLocked, onLock])

  return (
    <div className="relative w-64 h-12 bg-warm-surface/50 border border-warm-accent/15 rounded-full flex items-center shadow-inner overflow-hidden mx-auto transition-colors duration-500" style={{ backgroundColor: isLocked ? 'rgba(45,41,38,0.05)' : '' }}>
      <motion.div 
         className="absolute left-0 top-0 bottom-0 bg-warm-text/10 origin-left" 
         style={{ scaleX: isLocked ? 1 : bgScaleX }}
      />
      
      <div className="absolute inset-0 flex justify-center items-center pointer-events-none z-0">
          <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium text-warm-text/60">{label}</span>
      </div>

      <motion.div
         style={{ x }}
         drag={!isLocked ? "x" : false}
         dragConstraints={{ left: 0, right: 208 }} 
         dragElastic={0}
         dragMomentum={false}
         dragSnapToOrigin={!isLocked}
         initial={{ x: 0 }}
         animate={isLocked ? { x: 208, backgroundColor: '#2D2926' } : {}}
         transition={isLocked ? { type: "spring", stiffness: 400, damping: 25 } : { duration: 0 }}
         className="w-10 h-10 ml-1 bg-warm-text rounded-full shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing touch-none relative z-10 transition-transform"
      >
         <div className={`w-2 h-2 rounded-full transition-colors ${isLocked ? 'bg-warm-accent' : 'bg-warm-bg/50'}`} />
      </motion.div>
    </div>
  )
}

function MomentGlowGame({ onComplete }) {
  const [locks, setLocks] = useState([false, false, false])
  const isAligned = locks.every(Boolean)

  const handleLock = (index) => {
    if (!locks[index]) {
      setLocks(prev => {
        const next = [...prev]
        next[index] = true
        return next
      })
      window.navigator?.vibrate?.(40)
    }
  }

  const [isExploded, setIsExploded] = useState(false)
  useEffect(() => {
    if (isAligned) {
      window.navigator?.vibrate?.([40, 60, 40])
      setTimeout(() => setIsExploded(true), 800)
    }
  }, [isAligned])

  const labels = ['Thought', 'Word', 'Action']

  return (
    <motion.div
      className="flex flex-col items-center justify-center w-full max-w-md text-center p-4 relative h-full"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <div className="flex flex-col items-center justify-center w-full h-full relative z-20">
        <AnimatePresence mode="wait">
          {!isExploded ? (
            <motion.div 
              key="game"
              className="flex flex-col items-center justify-center w-full" 
              initial={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 1 }}
            >
              <p className="text-xs md:text-sm text-warm-muted uppercase tracking-[0.2em] mb-12">
                Align to unlock
              </p>
              
              <div className="flex flex-col space-y-6 w-full">
                 {labels.map((label, index) => (
                    <AlignmentSlider 
                      key={index} 
                      label={label} 
                      isLocked={locks[index]} 
                      onLock={() => handleLock(index)} 
                    />
                 ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="complete"
              className="space-y-8 flex flex-col items-center w-full px-4" 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.5, ease: cinematicEase }}
            >
              <p className="text-xl md:text-2xl font-light leading-relaxed text-warm-text p-6 bg-warm-surface/80 rounded-3xl border border-warm-accent/10 shadow-xl shadow-warm-text/5">
                Grateful for your selfless guidance and belief in me.<br/><br/>It keeps pushing me to achieve great heights.
              </p>
              <button onClick={onComplete} className="px-10 py-4 bg-warm-text text-warm-bg rounded-full text-sm font-medium hover:bg-[#1A1816] transition-colors shadow-lg active:scale-95 focus:outline-none cursor-pointer relative z-50">
                Continue
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Background flash on align */}
      <motion.div 
         className="absolute inset-0 pointer-events-none z-0"
         animate={isAligned ? { backgroundColor: 'rgba(184, 150, 117, 0.1)', filter: 'blur(30px)' } : {}}
         transition={{ duration: 2 }}
      />
    </motion.div>
  )
}

// ---------------------------------------------------------
// MOMENT 6: Photo Reveal 1 (Smiling)
// ---------------------------------------------------------
function MomentPhoto1({ onComplete }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center w-full max-w-md text-center p-4 relative"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <div className="space-y-10 flex flex-col items-center w-full">
        <motion.div
           initial={{ scale: 0.9, opacity: 0, y: 20 }}
           animate={{ scale: 1, opacity: 1, y: 0 }}
           transition={{ duration: 1.5, ease: cinematicEase }}
           className="w-full relative"
        >
          <img 
            src={imgSmiling} 
            alt="Smiling moment" 
            className="rounded-2xl shadow-[0_20px_60px_-15px_rgba(28,26,24,0.3)] border border-warm-accent/20 w-full h-auto max-h-[50vh] object-cover bg-warm-surface"
          />
        </motion.div>

        <motion.p 
           className="text-lg md:text-xl font-light leading-relaxed text-warm-text italic px-2"
           initial={{ y: 20, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 1, duration: 1.5 }}
        >
          "Wishing you endless happiness and smiles like this always, ma’am."
        </motion.p>

        <motion.button 
           onClick={onComplete} 
           className="px-10 py-4 bg-warm-text text-warm-bg rounded-full text-sm font-medium hover:bg-[#1A1816] transition-colors shadow-lg active:scale-95 focus:outline-none"
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 2.5, duration: 1 }}
        >
          Continue
        </motion.button>
      </div>
    </motion.div>
  )
}
