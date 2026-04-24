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
    <div className="w-full bg-[#111111] py-4 overflow-hidden border-y border-[#222]">
      <div className="flex animate-marquee whitespace-nowrap">
        {allItems.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-2 mx-8">
            <span className="text-[#E8500A] text-base">{item.symbol}</span>
            <span className="font-dm text-sm text-[#999999] uppercase tracking-widest">
              {item.text}
            </span>
            <span className="text-[#333] ml-6">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}
