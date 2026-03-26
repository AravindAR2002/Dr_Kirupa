import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useMotionValue, useTransform, useAnimation } from 'framer-motion'

const cinematicEase = [0.25, 1, 0.5, 1]

export default function StoryReveal({ onNext }) {
  const [currentMoment, setCurrentMoment] = useState(0)
  const isTransitioning = useRef(false)

  const handleNext = () => {
    if (isTransitioning.current) return;
    isTransitioning.current = true;
    setTimeout(() => { isTransitioning.current = false }, 1000);

    if (currentMoment < 5) setCurrentMoment(prev => prev + 1)
    else onNext()
  }

  const moments = [
    <MomentOpening key="m0" onComplete={handleNext} />,
    <MomentBlurGame key="m1" onComplete={handleNext} />,
    <MomentStructureGame key="m2" onComplete={handleNext} />,
    <MomentPolishGame key="m3" onComplete={handleNext} />,
    <MomentBalanceGame key="m4" onComplete={handleNext} />,
    <MomentGlowGame key="m5" onComplete={handleNext} />
  ]

  return (
    <div className="flex-1 flex items-center justify-center p-6 bg-warm-bg w-full h-full relative overflow-hidden">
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
      className="flex flex-col items-center justify-center h-full w-full text-center max-w-lg cursor-pointer focus:outline-none"
      onClick={onComplete}
      aria-label="Continue to message"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <h2 className="text-2xl md:text-3xl font-light text-warm-text tracking-wide min-h-[40px]">
        {displayText}
        <motion.span 
          animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 1, ease: cinematicEase }}
          className="inline-block w-[2px] h-[1em] bg-warm-accent/50 ml-1 align-middle"
        />
      </h2>
      {displayText.length === text.length && (
        <motion.div 
          className="mt-20 h-10"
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
  
  // Center is at 100px (slider is 200px wide). We want blur to be 0 when x is near 100.
  // Transform distance from 100 into a blur value (0px to 20px)
  const blurValue = useTransform(x, [0, 100, 200], [20, 0, 20])
  const opacityValue = useTransform(x, [0, 100, 200], [0.1, 1, 0.1])
  const dynamicFilter = useTransform(blurValue, v => `blur(${v}px)`)
  
  // Track continuous changes to lock it if they hold it perfectly centered
  useEffect(() => {
    let timeout;
    const unsubscribe = x.on("change", (latest) => {
      if (!isFocused && latest > 90 && latest < 110) {
        // If holding near center for 800ms, lock it in
        clearTimeout(timeout)
        timeout = setTimeout(() => {
          setIsFocused(true)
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
      className="flex flex-col items-center justify-center h-full w-full max-w-xl text-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: "blur(15px)" }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <motion.div
        className="p-8 rounded-3xl w-full"
        style={!isFocused ? { filter: dynamicFilter, opacity: opacityValue } : {}}
        animate={isFocused ? { filter: "blur(0px)", opacity: 1 } : {}}
        transition={{ duration: 1, ease: cinematicEase }}
      >
        <p className="text-2xl md:text-3xl font-light leading-relaxed text-warm-text pointer-events-none select-none">
          Not just taught for exams, but gaining real-world knowledge used every day.
        </p>
      </motion.div>
      
      {!isFocused ? (
        <motion.div className="mt-16 flex flex-col items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          <p className="text-xs text-warm-muted uppercase tracking-[0.2em] mb-6 animate-pulse">
            Slide to focus
          </p>
          {/* Drag slider */}
          <div className="w-[200px] h-[2px] bg-warm-accent/20 relative rounded-full flex items-center">
            {/* Target zone indicator */}
            <div className="absolute left-1/2 -ml-[10px] w-[20px] h-[4px] bg-warm-accent/30 rounded-full" />
            
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 200 }}
              dragElastic={0}
              dragMomentum={false}
              style={{ x }}
              className="w-6 h-6 bg-warm-text rounded-full shadow-md cursor-grab active:cursor-grabbing absolute -left-3"
            />
          </div>
        </motion.div>
      ) : (
        <motion.button 
          onClick={onComplete} 
          className="mt-20 px-8 py-4 bg-warm-surface border border-warm-accent/20 rounded-full text-warm-text text-sm hover:bg-warm-surface-hover transition-colors shadow-sm focus:outline-none"
          initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.5, ease: cinematicEase }}
        >
          Continue
        </motion.button>
      )}
    </motion.div>
  )
}

// ---------------------------------------------------------
// MOMENT 2: Scattered to Structured (The Missing Piece)
// ---------------------------------------------------------
function MomentStructureGame({ onComplete }) {
  const [isPlaced, setIsPlaced] = useState(false)
  const targetRef = useRef(null)

  // 3x3 grid dots. One missing at the center (index 4).
  const staticDots = [0, 1, 2, 3, 5, 6, 7, 8]

  // Handles drag end. Checks if dropped near the center missing slot.
  const handleDragEnd = (event, info) => {
    if (!targetRef.current) return;
    const targetRect = targetRef.current.getBoundingClientRect()
    const dropperY = info.point.y
    const dropperX = info.point.x

    // Give a generous drop zone around the missing center piece
    const dropZoneSize = 60;
    if (
      dropperX > targetRect.left - dropZoneSize && dropperX < targetRect.right + dropZoneSize &&
      dropperY > targetRect.top - dropZoneSize && dropperY < targetRect.bottom + dropZoneSize
    ) {
      setIsPlaced(true)
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full max-w-md text-center relative"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <div className="w-[150px] h-[150px] relative mt-10">
        <div className="grid grid-cols-3 grid-rows-3 gap-6 w-full h-full p-2 place-items-center relative z-0">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="w-3 h-3 flex items-center justify-center">
              {i === 4 ? (
                // The empty slot drop target
                <div ref={targetRef} className="w-full h-full rounded-full border border-warm-accent/30 border-dashed" />
              ) : (
                <div className="w-full h-full bg-warm-accent rounded-full opacity-40" />
              )}
            </div>
          ))}
        </div>
      </div>

      <motion.div className="mt-20 h-40" animate={{ opacity: isPlaced ? 1 : 0 }} transition={{ duration: 1.5 }}>
        {isPlaced && (
          <div className="space-y-10 flex flex-col items-center">
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-warm-text">
              Learning to think like a researcher, creating order from chaos.
            </p>
            <button onClick={onComplete} className="px-8 py-3 bg-warm-surface border border-warm-accent/20 rounded-full text-warm-text text-sm hover:bg-warm-surface-hover transition-colors">
              Continue
            </button>
          </div>
        )}
      </motion.div>
      
      {!isPlaced && (
        <motion.div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          <motion.p className="text-xs text-warm-muted uppercase tracking-[0.2em] absolute bottom-[20%] animate-pulse">
            Drag the missing piece into order
          </motion.p>
          
          {/* Draggable missing piece */}
          <motion.div
            drag
            dragConstraints={{ left: -150, right: 150, top: -200, bottom: 200 }}
            dragElastic={0.2}
            dragSnapToOrigin={!isPlaced} // snap back if they miss
            onDragEnd={handleDragEnd}
            initial={{ x: 100, y: 150, rotate: 0 }}
            animate={isPlaced ? { x: 0, y: -99, scale: 1 } : { rotate: 360 }} // -99 to snap perfectly over the cell
            transition={isPlaced ? { type: "spring", stiffness: 300, damping: 20 } : { duration: 10, repeat: Infinity, ease: "linear" }}
            className={`w-10 h-10 -ml-5 -mt-5 flex items-center justify-center bg-transparent absolute cursor-grab active:cursor-grabbing pointer-events-auto ${isPlaced ? 'pointer-events-none' : ''}`}
          >
            <div className={`w-3 h-3 rounded-full ${isPlaced ? 'bg-warm-accent opacity-40' : 'bg-warm-text'}`} />
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

// ---------------------------------------------------------
// MOMENT 3: Rough to Polished (The Sander/Scrubber)
// ---------------------------------------------------------
function MomentPolishGame({ onComplete }) {
  const [polishCount, setPolishCount] = useState(0)
  const isPolished = polishCount >= 100

  const handlePan = (e, info) => {
    // Increment polish on movement
    if (Math.abs(info.delta.x) > 1 || Math.abs(info.delta.y) > 1) {
      setPolishCount(prev => Math.min(100, prev + 2))
    }
  }

  // Border radius shifts from jagged to smooth circle based on polishCount
  const radiusA = 20 + (polishCount * 0.3); // 20 -> 50
  const radiusB = 60 - (polishCount * 0.1); // 60 -> 50
  const radiusC = 30 + (polishCount * 0.2); // 30 -> 50
  const radiusD = 70 - (polishCount * 0.2); // 70 -> 50
  const borderRadiusStyle = isPolished ? "50%" : `${radiusA}% ${radiusB}% ${radiusC}% ${radiusD}% / ${radiusB}% ${radiusC}% ${radiusD}% ${radiusA}%`;

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full max-w-md text-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, filter: "blur(15px)" }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      <motion.div
        className="w-32 h-32 bg-warm-text cursor-grab active:cursor-grabbing flex items-center justify-center"
        onPan={!isPolished ? handlePan : undefined}
        aria-label="Refine shape"
        initial={{ rotate: 0 }}
        style={{ borderRadius: borderRadiusStyle }}
        animate={isPolished 
          ? { rotate: 360, backgroundColor: "#2D2926", scale: 0.85 } 
          : { rotate: polishCount * 2 }
        }
        transition={isPolished ? { duration: 2.5, ease: cinematicEase } : { type: "spring", stiffness: 300, damping: 30 }}
      >
        {!isPolished && (
          <span className="text-white/20 select-none text-[10px] uppercase font-bold tracking-widest pointer-events-none">
            {100 - polishCount}%
          </span>
        )}
      </motion.div>

      <motion.div className="mt-20 min-h-[140px]" animate={{ opacity: isPolished ? 1 : 0 }} transition={{ duration: 1.5 }}>
        {isPolished && (
          <div className="space-y-10 flex flex-col items-center">
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-warm-text">
              Inspired by your standard of work; a mindset of quality in everything I do.
            </p>
            <button onClick={onComplete} className="px-8 py-3 bg-warm-surface border border-warm-accent/20 rounded-full text-warm-text text-sm hover:bg-warm-surface-hover transition-colors focus:outline-none">
              Continue
            </button>
          </div>
        )}
      </motion.div>
      
      {!isPolished && (
        <motion.p className="text-xs text-warm-muted uppercase tracking-[0.2em] absolute bottom-[25%] animate-pulse pointer-events-none">
          Scrub the shape to polish it
        </motion.p>
      )}
    </motion.div>
  )
}

// ---------------------------------------------------------
// MOMENT 4: Chaotic to Synchronized (The Lever & Wedge)
// ---------------------------------------------------------
function MomentBalanceGame({ onComplete }) {
  const [isBalanced, setIsBalanced] = useState(false)
  const leftZoneRef = useRef(null)

  const handleDragEnd = (event, info) => {
    if (!leftZoneRef.current) return;
    const rect = leftZoneRef.current.getBoundingClientRect()
    // Target dropped into the left bounding box
    if (info.point.x >= rect.left && info.point.x <= rect.right && info.point.y >= rect.top && info.point.y <= rect.bottom) {
      setIsBalanced(true)
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full max-w-sm text-center relative pointer-events-auto"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      {/* The Seesaw System */}
      <div className="w-full h-40 flex flex-col items-center justify-end relative mt-10">
        
        {/* The rotating lever beam */}
        <motion.div 
          className="w-full h-2 bg-warm-accent/60 rounded-full relative z-10 flex justify-between px-2 items-center"
          initial={{ rotate: 15 }} // tilted heavily right
          animate={{ rotate: isBalanced ? 0 : 15 }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          style={{ originX: 0.5, originY: 0.5 }}
        >
          {/* Static Weight on Right */}
          <div className="w-8 h-8 bg-warm-text rounded-md absolute right-4 -top-8 flex items-center justify-center">
            <span className="text-[10px] text-warm-bg font-bold">10kg</span>
          </div>

          {/* Empty left drop zone for the user to balance */}
          <div 
            ref={leftZoneRef} 
            className="w-10 h-10 border border-warm-accent/40 border-dashed rounded-md absolute left-4 -top-9 flex items-center justify-center"
          >
            {isBalanced && (
               <div className="w-8 h-8 bg-warm-text rounded-md flex items-center justify-center shadow-lg">
                 <span className="text-[10px] text-warm-bg font-bold">10kg</span>
               </div>
            )}
          </div>
        </motion.div>

        {/* The Wedge / Fulcrum */}
        <div className="border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-b-[30px] border-b-warm-text mt-[-1px] z-0" />
      </div>

      <motion.div className="mt-20 min-h-[160px]" animate={{ opacity: isBalanced ? 1 : 0 }} transition={{ duration: 1.5 }}>
        {isBalanced && (
          <div className="space-y-10 flex flex-col items-center">
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-warm-text">
              A coordinator, a teacher, a mentor. Managing everything with true balance.
            </p>
            <button onClick={onComplete} className="px-8 py-3 bg-warm-surface border border-warm-accent/20 rounded-full text-warm-text text-sm hover:bg-warm-surface-hover transition-colors focus:outline-none">
              Continue
            </button>
          </div>
        )}
      </motion.div>

      {!isBalanced && (
        <motion.div className="absolute inset-0 z-20 pointer-events-none flex flex-col items-center justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          <motion.p className="text-xs text-warm-muted uppercase tracking-[0.2em] absolute bottom-[20%] animate-pulse">
            Drag the weight to balance
          </motion.p>

          {/* Draggable weight given to user */}
          <motion.div
            drag
            dragConstraints={{ left: -150, right: 150, top: -250, bottom: 250 }}
            dragElastic={0.2}
            dragSnapToOrigin={!isBalanced}
            onDragEnd={handleDragEnd}
            initial={{ x: 0, y: 150 }} // starts at bottom
            animate={isBalanced ? { opacity: 0, scale: 0 } : {}}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`w-12 h-12 flex items-center justify-center cursor-grab active:cursor-grabbing absolute pointer-events-auto ${isBalanced ? 'pointer-events-none' : ''}`}
          >
            <div className="w-8 h-8 bg-warm-text rounded-md flex items-center justify-center shadow-[0_10px_20px_-5px_rgba(45,41,38,0.3)]">
              <span className="text-[10px] text-warm-bg font-bold">10kg</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.div>
  )
}

// ---------------------------------------------------------
// MOMENT 5: Seed to Glow (The Ascent)
// ---------------------------------------------------------
function MomentGlowGame({ onComplete }) {
  const [isGrown, setIsGrown] = useState(false)

  // Drag upwards triggers the growth
  const handleDrag = (event, info) => {
    // Top of the screen is negative Y. If dragged above -120px, lock it.
    if (info.offset.y < -120) {
      setIsGrown(true)
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center justify-center h-full w-full max-w-sm text-center relative overflow-hidden"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: cinematicEase }}
    >
      {!isGrown && (
        <>
          <motion.p className="text-xs text-warm-muted uppercase tracking-[0.2em] absolute bottom-[30%] z-10 animate-pulse pointer-events-none">
            Pull the seed to the heights
          </motion.p>
          <div className="absolute bottom-[5%] w-full flex justify-center z-20 pointer-events-none">
            <div className="w-[2px] h-32 bg-gradient-to-t from-warm-text/30 to-transparent absolute bottom-5" />
          </div>
        </>
      )}

      {/* The Seed */}
      <motion.div
        drag={!isGrown ? "y" : false}
        dragConstraints={{ top: -150, bottom: 0 }}
        dragElastic={0.1}
        onDrag={handleDrag}
        className="w-16 h-16 flex items-center justify-center cursor-grab active:cursor-grabbing absolute bottom-[10%] z-30"
        initial={{ y: 0 }}
        animate={
          isGrown 
          ? { y: -250, scale: 50, filter: "blur(40px)", opacity: 0.1, backgroundColor: "#B89675" } // beautiful ambient glow overlaying entire top half
          : {}
        }
        transition={isGrown ? { duration: 3, ease: cinematicEase } : { type: "spring", stiffness: 300, damping: 25 }}
      >
        <motion.div
          className="w-4 h-4 rounded-full bg-warm-text"
          animate={isGrown ? { opacity: 0 } : { scale: [1, 1.3, 1] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <motion.div className="z-40 min-h-[180px] mt-0 relative pointer-events-auto" animate={{ opacity: isGrown ? 1 : 0, y: isGrown ? 0 : 20 }} transition={{ duration: 2, delay: 0.8, ease: cinematicEase }}>
        {isGrown && (
          <div className="space-y-10 flex flex-col items-center mt-32">
            <p className="text-2xl md:text-3xl font-light leading-relaxed text-warm-text">
              Grateful for your selfless guidance and belief in me.<br/><br/>It keeps pushing me to achieve great heights.
            </p>
            <button onClick={onComplete} className="px-10 py-4 bg-warm-text text-warm-bg rounded-full text-sm font-medium hover:bg-[#1A1816] transition-colors shadow-lg active:scale-95 focus:outline-none">
              Continue
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}
