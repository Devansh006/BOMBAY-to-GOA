import { motion } from 'framer-motion'
import { Bus, MapPin, Clock, IndianRupee, CheckCircle2, XCircle, Route } from 'lucide-react'

const travelInfo = [
  { icon: Bus, label: 'Vehicle', value: '14-Seater Urbania', color: 'from-goa-accent to-goa-sunset' },
  { icon: MapPin, label: 'Pickup', value: '16th April Night – Mumbai', color: 'from-goa-neon to-emerald-400' },
  { icon: Clock, label: 'Return', value: '19th April – After 3 PM', color: 'from-goa-pink to-rose-400' },
  { icon: Route, label: 'Usage', value: 'Includes Goa Sightseeing', color: 'from-goa-purple to-violet-400' },
]

const includes = ['State Tax', 'Driver Charges', 'Goa Sightseeing']
const excludes = ['Toll Charges', 'Parking Fees']

export default function TravelDetails() {
  return (
    <section id="travel" className="relative py-24 sm:py-32 px-6">
      {/* Background accents */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-goa-accent/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-goa-neon/3 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-goa-accent/80 glass mb-6">
            Logistics
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient from-white to-white/70">Travel Plan</span>
            <span className="ml-3">🚘</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto">
            Everything sorted. Just pack your bags and show up.
          </p>
        </motion.div>

        {/* Travel info cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {travelInfo.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative p-6 rounded-3xl glass glow-border overflow-hidden transition-all duration-300"
            >
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.color} opacity-50 group-hover:opacity-100 transition-opacity`} />

              <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${item.color} mb-4`}>
                <item.icon className="w-5 h-5 text-white" />
              </div>

              <p className="text-white/40 text-xs font-medium tracking-wider uppercase mb-1">
                {item.label}
              </p>
              <p className="text-white font-semibold">
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Pricing card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-goa-card via-goa-deeper to-goa-card" />
          <div className="absolute inset-0 glass" />

          <div className="relative p-8 sm:p-10">
            <div className="flex flex-col lg:flex-row gap-10 items-start">
              {/* Price block */}
              <div className="flex-shrink-0">
                <div className="flex items-center gap-2 mb-2">
                  <IndianRupee className="w-5 h-5 text-goa-gold" />
                  <span className="text-white/40 text-sm font-medium uppercase tracking-wider">Total Cost</span>
                </div>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-5xl sm:text-6xl font-black text-gradient from-goa-gold via-goa-accent to-goa-gold">
                    ₹49,500
                  </span>
                </div>
                <p className="text-white/30 text-sm">For the entire vehicle</p>
              </div>

              {/* Includes / Excludes */}
              <div className="flex-1 grid sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-goa-neon font-semibold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    Includes
                  </h4>
                  <ul className="space-y-3">
                    {includes.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-white/70">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-goa-neon" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="text-goa-pink font-semibold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                    <XCircle className="w-4 h-4" />
                    Excludes
                  </h4>
                  <ul className="space-y-3">
                    {excludes.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-white/50">
                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-goa-pink/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
