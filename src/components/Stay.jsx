import { motion } from 'framer-motion'
import { Hotel, Star, ExternalLink, Waves, Umbrella } from 'lucide-react'

export default function Stay() {
  return (
    <section id="stay" className="relative py-24 sm:py-32 px-6">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-goa-purple/5 rounded-full blur-[150px]" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-goa-pink/80 glass mb-6">
            Accommodation
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient from-white to-white/70">Stay</span>
            <span className="ml-3">🏨</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto">
            A premium resort to recharge after the day's adventures.
          </p>
        </motion.div>

        {/* Resort card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          whileHover={{ y: -4 }}
          className="max-w-2xl mx-auto"
        >
          <div className="relative rounded-3xl overflow-hidden group">
            {/* Card background with gradient border effect */}
            <div className="absolute -inset-[1px] bg-gradient-to-br from-goa-neon/20 via-goa-purple/20 to-goa-pink/20 rounded-3xl group-hover:from-goa-neon/40 group-hover:via-goa-purple/40 group-hover:to-goa-pink/40 transition-all duration-500" />

            <div className="relative glass rounded-3xl p-8 sm:p-10">
              {/* Header with icons */}
              <div className="flex items-start justify-between mb-8">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-2xl bg-gradient-to-br from-goa-accent to-goa-pink">
                    <Hotel className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white">
                      Recommended Resort
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-goa-gold text-goa-gold" />
                      ))}
                      <span className="text-white/30 text-xs ml-1">Premium Stay</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-3 mb-8">
                {[
                  { icon: Waves, text: 'Beach Nearby' },
                  { icon: Umbrella, text: 'Pool Access' },
                  { icon: Star, text: 'Top Rated' },
                ].map((feature) => (
                  <span
                    key={feature.text}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 text-white/60 text-sm"
                  >
                    <feature.icon className="w-3.5 h-3.5 text-goa-neon" />
                    {feature.text}
                  </span>
                ))}
              </div>

              {/* CTA */}
              <a
                href="https://www.booking.com/Share-Qz9iDV"
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-3 px-8 py-4 rounded-2xl font-semibold text-white bg-gradient-to-r from-goa-neon/20 to-goa-neon/5 border border-goa-neon/30 hover:from-goa-neon/30 hover:to-goa-neon/10 hover:border-goa-neon/50 hover:shadow-[0_0_30px_rgba(0,245,212,0.15)] transition-all duration-300"
              >
                <Hotel className="w-5 h-5 text-goa-neon" />
                View Resort
                <ExternalLink className="w-4 h-4 text-goa-neon/60 group-hover/btn:text-goa-neon group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-all duration-300" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
