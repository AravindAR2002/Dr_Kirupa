import { motion, AnimatePresence } from 'framer-motion'
import { FileText, Phone, MessageCircle, Mail, Gift, Box, ExternalLink, GraduationCap } from 'lucide-react'
import { useState, useEffect } from 'react'
import confetti from 'canvas-confetti'
import imgMentees from '../../Project 25 - 26.png'

export default function FinalScreen({ onNext }) {
  const cinematicEase = [0.25, 1, 0.5, 1]
  const [copied, setCopied] = useState(false)

  // Gift Box Easter Egg State
  const [openedGift, setOpenedGift] = useState(false)
  const [giftStyle, setGiftStyle] = useState({ opacity: 0 })

  useEffect(() => {
    // Generate random position inside the bounds of the screen (10% to 80%)
    const top = Math.floor(Math.random() * 70) + 10;
    const left = Math.floor(Math.random() * 70) + 10;
    const scale = Math.random() * 0.4 + 0.8; // 0.8x to 1.2x scale
    const rotate = Math.random() * 40 - 20; // -20 to 20 deg

    setGiftStyle({
      top: `${top}%`,
      left: `${left}%`,
      scale: scale,
      rotate: rotate,
      opacity: 1
    })
  }, [])

  const handleCopy = () => {
    navigator.clipboard.writeText("7092909308")
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleGiftClick = () => {
    if (!openedGift) {
      setOpenedGift(true)
      confetti({ 
        particleCount: 150, 
        spread: 70, 
        origin: { y: 0.6 }, 
        colors: ['#B89675', '#2D2926', '#F5F3ED'] 
      })
    } else {
      window.open("https://cohort-pi.vercel.app/", "_blank")
    }
  }

  return (
    <motion.div 
      className="flex-1 flex flex-col items-center p-6 relative max-w-lg mx-auto w-full z-10 overflow-y-auto no-scrollbar scroll-smooth"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "blur(15px)" }}
      transition={{ duration: 2, ease: cinematicEase }}
      style={{ WebkitOverflowScrolling: 'touch' }}
    >
      {/* 
        The Gift Box Easter Egg
      */}
      <motion.button
        onClick={handleGiftClick}
        aria-label="Open Gift"
        className="absolute z-50 cursor-pointer focus:outline-none"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ 
          opacity: 1, 
          scale: giftStyle.scale, 
          top: giftStyle.top, 
          left: giftStyle.left, 
          rotate: giftStyle.rotate 
        }}
        transition={{ delay: 2.5, duration: 1.5, type: "spring", bounce: 0.5 }}
        whileHover={{ scale: giftStyle.scale * 1.1 }}
      >
        <AnimatePresence mode="wait">
          {!openedGift ? (
            <motion.div 
              key="closed"
              className="text-warm-accent opacity-40 hover:opacity-100 transition-opacity drop-shadow-md"
              exit={{ scale: 0, opacity: 0 }}
            >
              <Gift size={32} />
            </motion.div>
          ) : (
            <motion.div 
              key="open"
              className="w-12 h-12 bg-[#2D2926] rounded-xl flex items-center justify-center shadow-lg border border-warm-accent/30 hover:bg-[#1C1A18] transition-colors"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              title="Open Cohort App"
            >
              <img src="/favicon.svg" alt="Cohort App" className="w-6 h-6 invert opacity-80" onError={(e) => { e.target.style.display = 'none'; }} />
              <GraduationCap className="w-6 h-6 text-warm-bg" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <div className="flex-1 flex flex-col w-full mt-4 pb-12 w-full max-w-md mx-auto relative z-20">
        
        {/* Photo 2 Transition block */}
        <motion.div 
          className="w-full relative mb-12"
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 2, delay: 0.5, ease: cinematicEase }}
        >
          <div className="absolute inset-0 bg-warm-accent/10 blur-2xl rounded-full opacity-60 -z-10 translate-y-4" />
          <img 
            src={imgMentees} 
            alt="All Mentees Project 25-26" 
            className="rounded-3xl shadow-[0_20px_50px_-15px_rgba(45,41,38,0.2)] border border-warm-accent/15 w-full object-cover max-h-[45vh] bg-warm-surface"
          />
        </motion.div>

        <div className="flex flex-col items-center justify-center space-y-8 w-full text-center">
          <motion.p
            className="text-2xl md:text-3xl font-light text-warm-muted"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2, delay: 1.5, ease: cinematicEase }}
          >
            Grateful always,
          </motion.p>
          
          <motion.div
            className="text-center bg-warm-surface/40 p-8 rounded-[2rem] border border-warm-accent/10 shadow-sm w-full backdrop-blur-md relative overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 2.5, delay: 2.5, ease: cinematicEase }}
          >
            {/* Soft inner glow for card */}
            <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-warm-text/10 to-transparent" />
            
            <h1 className="text-4xl md:text-5xl font-medium tracking-tight text-warm-text mb-3">
              Aravind
            </h1>
            <p className="text-sm md:text-base font-light text-warm-muted tracking-widest mt-2 uppercase">
              MBA (24 - 26)
            </p>
            <p className="text-sm md:text-base font-light text-warm-muted/70 tracking-widest uppercase">
              PSGIM
            </p>

            {/* Contact Details Links */}
            <motion.div 
              className="flex gap-8 justify-center mt-10 items-center relative"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.5, duration: 1.5, ease: cinematicEase }}
            >
              <button 
                onClick={handleCopy} 
                className="text-warm-muted hover:text-warm-text transition-colors relative cursor-pointer" 
                title="Copy Phone Number"
              >
                <div className="p-3 bg-warm-bg rounded-full border border-warm-accent/5 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <AnimatePresence>
                  {copied && (
                    <motion.span 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute -top-12 left-1/2 -translate-x-1/2 text-[10px] bg-warm-text text-warm-bg px-3 py-1.5 rounded uppercase tracking-wider font-medium whitespace-nowrap shadow-lg"
                    >
                      Copied
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
              
              <a 
                href="https://wa.me/917092909308" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-warm-muted hover:text-[#25D366] transition-colors" 
                title="WhatsApp Aravind"
              >
                <div className="p-3 bg-warm-bg rounded-full border border-warm-accent/5 shadow-sm">
                  <MessageCircle className="w-5 h-5" />
                </div>
              </a>
              
              <a 
                href="mailto:aravindkrishnan000@gmail.com" 
                className="text-warm-muted hover:text-warm-text transition-colors" 
                title="Email Aravind"
              >
                <div className="p-3 bg-warm-bg rounded-full border border-warm-accent/5 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
              </a>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          className="mt-12 w-full text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4.5, duration: 2, ease: cinematicEase }}
        >
          <button
            onClick={onNext}
            className="px-8 py-4 mx-auto border border-transparent rounded-full text-sm font-medium text-warm-bg bg-warm-text hover:bg-[#1A1816] focus:outline-none transition-all flex items-center justify-center gap-3 active:scale-95 shadow-[0_10px_30px_-10px_rgba(45,41,38,0.5)] w-full"
          >
            <FileText className="w-4 h-4" />
            Read full message
          </button>
        </motion.div>
      </div>
    </motion.div>
  )
}
