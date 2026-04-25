export default function Ticker() {
  const items = [
    { symbol: '⚡', text: 'Instant Alerts' },
    { symbol: '✉', text: 'AI Email Replies' },
    { symbol: '📄', text: 'One-Click Quotes' },
    { symbol: '📊', text: 'Lead Dashboard' },
    { symbol: '🔄', text: 'Auto Follow-Ups' },
    { symbol: '📈', text: 'Weekly Reports' },
  ]

  const allItems = [...items, ...items]

  return (
    <div className="w-full bg-[#0A2540] py-4 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {allItems.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 mx-8">
            <span className="text-[#F97316] text-base">{item.symbol}</span>
            <span className="font-dm text-sm text-white/70 uppercase tracking-widest">
              {item.text}
            </span>
            <span className="text-white/20 ml-6">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
