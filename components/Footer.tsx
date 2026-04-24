export default function Footer() {
  return (
    <footer className="bg-[#111111] border-t border-white/[0.08] py-8">
      <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <span className="font-barlow font-black text-xl tracking-tight select-none">
          <span className="text-white">Fab</span>
          <span className="text-[#E8500A]">Flow</span>
        </span>

        {/* Copyright */}
        <p className="font-dm text-sm text-[#555555]">
          © 2026 FabFlow. Built for metal fab shops.
        </p>
      </div>
    </footer>
  )
}
