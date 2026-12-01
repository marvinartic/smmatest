import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CtaSection() {
  return (
    <section className="relative w-full bg-white text-black py-24 md:py-32 overflow-hidden">
      
      {/* Lueur subtile en fond réduite */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-zinc-100 rounded-full blur-[80px] pointer-events-none z-0" />

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center max-w-3xl">
        
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight mb-6">
          Prenez <br className="md:hidden" />
          <span className=" bg-clip-text bg-gradient-to-r from-black via-zinc-600 to-zinc-400">
            l'avantage.
          </span>
        </h2>
        
        <p className="text-lg md:text-xl text-zinc-500 font-medium mb-10 max-w-xl">
          Votre marché n'attend pas. Construisons l'actif digital qui vous placera devant la concurrence.
        </p>

        <Link href="/contact">
          <button 
            className="
              group relative h-14 px-10 rounded-full text-sm font-bold uppercase tracking-wider
              bg-black text-white border border-zinc-800/50
              shadow-[inset_0_4px_8px_rgba(255,255,255,0.25),_inset_0_1px_1px_rgba(255,255,255,0.4)]
              hover:shadow-[inset_0_5px_12px_rgba(255,255,255,0.35)]
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-300
              flex items-center gap-3
            "
          >
            <span>Démarrer votre projet</span>
            <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </Link>

      </div>
    </section>
  )
}