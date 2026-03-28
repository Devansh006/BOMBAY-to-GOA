import { motion } from 'framer-motion'
import { Heart, Palmtree, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="relative py-12 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3"
          >
            <Palmtree className="w-5 h-5 text-goa-neon" />
            <span className="text-white font-semibold">
              Goa Trip 2026
            </span>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center gap-6 text-sm text-white/30"
          >
            <span className="inline-flex items-center gap-2 hover:text-white/60 transition-colors cursor-pointer">
              <Mail className="w-4 h-4" />
              Devansh Singhai
            </span>
            <a href="tel:8850419004" className="inline-flex items-center gap-2 hover:text-white/60 transition-colors cursor-pointer">
              <Phone className="w-4 h-4" />
              8850419004 / 7974033305
            </a>
          </motion.div>

          {/* Made with love */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-1.5 text-xs text-white/20"
          >
            Made with
            <Heart className="w-3 h-3 text-goa-pink fill-goa-pink" />
            for the crew
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
