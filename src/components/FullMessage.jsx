import { motion } from 'framer-motion'

export default function FullMessage() {
  const cinematicEase = [0.25, 1, 0.5, 1]

  return (
    <motion.div
      className="flex-1 overflow-y-auto p-6 md:p-12 w-full mx-auto bg-warm-bg text-warm-text selection:bg-warm-accent/20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 2, ease: cinematicEase }}
    >
      <div className="max-w-2xl mx-auto py-12 md:py-24">
        <article className="space-y-8 text-lg md:text-xl font-light leading-relaxed tracking-wide text-warm-text/90">
          
          <p className="font-normal text-warm-text">
            To the best mentor in the world,
          </p>

          <p>
            I am grateful for the opportunity to be a mentee under you. Though I have attended your class for only one subject in Sem 3, I was inspired by your teaching style &mdash; the way you ensure that we are not just taught for exams, but that we gain real-world knowledge that is always useful and can be used at our workplace.
          </p>

          <p>
            I have also learned how to think like a researcher, which I have used in many places and even taught my friends how to do their research. You inspired me with your quality of work, even in small assignments, which made me think the same way. I am sure that wherever I go, I will give quality work that will benefit me.
          </p>

          <p>
            I am truly inspired by your ability to multitask and manage multiple things at the same time &mdash; being a programme coordinator, a teacher, a mentor, and also handling your personal life. I truly aspire to be at your level one day (if it's possible).
          </p>

          <p>
            I am grateful to have you as my guide, who genuinely prays for me to succeed in my life, in my profession, and in my business. Helping me monetize our cohort app without any selflessness is a rare quality that only a few people have.
          </p>

          <p>
            Your trust in me will keep pushing me to achieve great heights, which truly shows that you are the best mentor.
          </p>

          <div className="pt-20 sm:pt-28 mt-20 border-t border-warm-accent/20">
            <p className="text-warm-muted font-normal uppercase tracking-[0.2em] text-xs mb-5">Grateful always,</p>
            <p className="font-medium text-2xl text-warm-text mb-2">Aravind</p>
            <p className="text-warm-muted font-light text-sm md:text-base tracking-wide">MBA (24 - 26), PSGIM</p>
          </div>

        </article>
      </div>
    </motion.div>
  )
}
