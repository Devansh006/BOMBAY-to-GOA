import { motion } from 'framer-motion'
import { ShieldCheck, AlertCircle, IndianRupee } from 'lucide-react'

export default function Payment() {
  return (
    <section id="payment" className="relative py-24 sm:py-32 px-6">
      <div className="absolute top-0 left-1/4 w-80 h-80 bg-goa-accent/5 rounded-full blur-[120px]" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase text-goa-gold/80 glass mb-6">
            Booking
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient from-white to-white/70">Confirm Your Spot</span>
            <span className="ml-3">💸</span>
          </h2>
          <p className="text-white/40 max-w-lg mx-auto">
            Secure your seat. Limited spots available.
          </p>
        </motion.div>

        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute -inset-[1px] bg-gradient-to-br from-goa-gold/20 via-goa-accent/20 to-goa-pink/20 rounded-3xl" />

            <div className="relative glass rounded-3xl p-8 sm:p-10">
              {/* Amount highlight */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-goa-gold/10 text-goa-gold text-sm font-medium mb-4">
                  <IndianRupee className="w-4 h-4" />
                  Booking Amount
                </div>
                <div className="text-5xl sm:text-6xl font-black text-gradient from-goa-gold via-goa-accent to-goa-gold mb-2">
                  ₹2,000
                </div>
                <p className="text-white/40 text-sm">Per person to confirm your booking</p>
              </div>

              {/* QR Code */}
              <div className="flex justify-center mb-8">
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="relative rounded-2xl overflow-hidden bg-white p-3 shadow-[0_0_40px_rgba(255,214,10,0.1)]"
                >
                  <img
                    src={import.meta.env.BASE_URL + 'qr-code.png'}
                    alt="Pay via Google Pay – Devansh Singhai"
                    className="w-56 h-auto rounded-xl"
                  />
                </motion.div>
              </div>
              <p className="text-center text-white/30 text-xs mb-8">
                Scan with any UPI app to pay <span className="text-goa-gold font-medium">Devansh Singhai</span>
              </p>

              {/* Security note */}
              <div className="flex items-start gap-3 p-4 rounded-2xl bg-goa-accent/5 border border-goa-accent/10">
                <ShieldCheck className="w-5 h-5 text-goa-neon flex-shrink-0 mt-0.5" />
                <p className="text-white/50 text-sm leading-relaxed">
                  Send <span className="text-goa-gold font-semibold">₹2,000</span> to confirm your booking.
                  Share the screenshot once done.
                </p>
              </div>

              {/* Warning */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="mt-4 flex items-start gap-3 p-4 rounded-2xl bg-goa-pink/5 border border-goa-pink/10"
              >
                <AlertCircle className="w-5 h-5 text-goa-pink flex-shrink-0 mt-0.5" />
                <p className="text-white/40 text-sm leading-relaxed">
                  Only confirmed payments will be considered final. No spot is reserved without payment.
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
