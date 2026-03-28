import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Palmtree, Menu, X } from 'lucide-react'

const links = [
  { label: 'Overview', href: '#overview' },
  { label: 'Travel', href: '#travel' },
  { label: 'Stay', href: '#stay' },
  { label: 'Payment', href: '#payment' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className={`max-w-6xl mx-auto px-6 transition-all duration-500 ${
          scrolled ? 'glass rounded-2xl mx-4 sm:mx-auto px-6 py-3' : ''
        }`}>
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <Palmtree className="w-5 h-5 text-goa-neon group-hover:rotate-12 transition-transform duration-300" />
              <span className="font-bold text-white text-sm sm:text-base">
                GOA <span className="text-goa-neon">2026</span>
              </span>
            </a>

            {/* Desktop links */}
            <div className="hidden sm:flex items-center gap-1">
              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/5 transition-all duration-300"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#payment"
                className="ml-2 px-5 py-2 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-goa-accent to-goa-pink hover:shadow-[0_0_20px_rgba(255,107,53,0.3)] transition-all duration-300"
              >
                Book Now
              </a>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="sm:hidden p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-all"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 pt-24 px-6 bg-goa-dark/95 backdrop-blur-xl sm:hidden"
          >
            <div className="flex flex-col gap-2">
              {links.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="px-4 py-3 rounded-xl text-lg text-white/70 hover:text-white hover:bg-white/5 transition-all"
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#payment"
                onClick={() => setMobileOpen(false)}
                className="mt-4 px-6 py-4 rounded-2xl text-center font-semibold text-white bg-gradient-to-r from-goa-accent to-goa-pink"
              >
                Book Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
