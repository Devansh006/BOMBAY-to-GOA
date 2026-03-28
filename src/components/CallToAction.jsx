import { motion } from 'framer-motion'
import { Flame, ArrowRight } from 'lucide-react'

export default function CallToAction() {
  return (
    <section className="relative py-24 sm:py-32 px-6 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-goa-dark via-[#1a0533] to-goa-dark" />
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(255,107,53,0.1) 0%, rgba(247,37,133,0.05) 50%, transparent 70%)',
          }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <Flame className="w-12 h-12 text-goa-accent" />
          </motion.div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
            <span className="text-gradient from-white via-white to-white/70">
              Don't miss out.
            </span>
            <br />
            <span className="text-gradient from-goa-accent via-goa-pink to-goa-purple">
              This trip is going to be unforgettable
            </span>
            <span className="ml-2">🔥</span>
          </h2>

          <p className="text-white/40 text-lg max-w-xl mx-auto mb-10">
            The beaches are calling. The crew is ready. The only question is — are you in?
          </p>

          <motion.a
            href="#payment"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex items-center gap-3 px-10 py-5 rounded-2xl font-bold text-lg text-white relative overflow-hidden transition-shadow duration-300 hover:shadow-[0_0_60px_rgba(255,107,53,0.3)]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-goa-accent via-goa-pink to-goa-purple" />
            <div className="absolute inset-0 bg-gradient-to-r from-goa-pink via-goa-purple to-goa-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <span className="relative z-10 flex items-center gap-3">
              I'm In
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
            </span>
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
