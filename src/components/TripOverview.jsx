import { motion } from 'framer-motion'
import { Calendar, MapPin, Users, Sparkles } from 'lucide-react'

const highlights = [
  { icon: Calendar, label: 'Duration', value: '3 Nights', color: 'text-goa-accent' },
  { icon: MapPin, label: 'Destination', value: 'Goa, India', color: 'text-goa-neon' },
  { icon: Users, label: 'Group Trip', value: 'Friends Only', color: 'text-goa-pink' },
  { icon: Sparkles, label: 'Vibe', value: 'Epic & Chill', color: 'text-goa-gold' },
]

export default function TripOverview() {
  return (
    <section id="overview" className="relative py-24 sm:py-32 px-6">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-goa-purple/5 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-goa-neon/80 glass mb-6">
            The Plan
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">
            <span className="text-gradient from-white to-white/70">
              Your Epic Escape Awaits
            </span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
            An exciting group trip to Goa filled with beach vibes, road trip adventures,
            good food, and memories that will last a lifetime. Get ready for the trip of the year.
          </p>
        </motion.div>

        {/* Highlight cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative p-6 sm:p-8 rounded-3xl glass glow-border text-center cursor-default transition-all duration-300"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className={`inline-flex p-3 rounded-2xl bg-white/5 mb-4 ${item.color}`}>
                <item.icon className="w-6 h-6" />
              </div>

              <p className="text-white/40 text-xs font-medium tracking-wider uppercase mb-1">
                {item.label}
              </p>
              <p className="text-white font-semibold text-lg">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Date highlight strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 p-6 sm:p-8 rounded-3xl glass glow-border"
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 w-14 h-14 rounded-2xl bg-gradient-to-br from-goa-accent to-goa-pink flex items-center justify-center">
                <Calendar className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white/40 text-sm">Trip Dates</p>
                <p className="text-white font-semibold text-lg">
                  16th April (Night) → 19th April, 2026
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <span className="px-3 py-1.5 rounded-full bg-goa-neon/10 text-goa-neon font-medium">
                3 Nights
              </span>
              <span className="px-3 py-1.5 rounded-full bg-goa-accent/10 text-goa-accent font-medium">
                Road Trip
              </span>
              <span className="px-3 py-1.5 rounded-full bg-goa-pink/10 text-goa-pink font-medium">
                Sightseeing
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
