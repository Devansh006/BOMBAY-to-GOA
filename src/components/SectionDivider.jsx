export default function SectionDivider() {
  return (
    <div className="flex justify-center py-2">
      <div className="flex items-center gap-3">
        <div className="w-16 h-px bg-gradient-to-r from-transparent to-white/10" />
        <div className="w-1.5 h-1.5 rounded-full bg-goa-neon/30" />
        <div className="w-16 h-px bg-gradient-to-l from-transparent to-white/10" />
      </div>
    </div>
  )
}
