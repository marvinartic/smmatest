import { ArrowRight, Globe } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-white text-foreground selection:bg-black/5">
      
      {/* --- BACKGROUND --- */}
      <div className="absolute inset-0 z-0 h-full w-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:24px_24px] opacity-40"></div>
      <div className="absolute top-0 left-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-50/30 blur-[120px] pointer-events-none" />

      {/* --- MAIN CONTENT --- */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4 pt-32 pb-20">
        
        <h1 className="max-w-5xl text-6xl md:text-8xl font-bold tracking-tighter leading-[1] mb-8 animate-in fade-in slide-in-from-bottom-8 duration-1000 text-black">
          Ne soyez plus&nbsp;
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-black via-zinc-500 to-zinc-300 blur-[0.5px] select-none opacity-80">
             invisible
          </span>
          <br />
          pour vos clients.
        </h1>

        <p className="max-w-2xl text-lg md:text-xl text-muted-foreground/80 mb-12 leading-relaxed tracking-tight animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
          Sans une présence digitale d'exception, vous cédez des parts de marché. 
          <span className="text-black font-medium"> Nous créons l'outil qui inverse la tendance.</span>
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-5 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          <Link href="/contact">
            <button 
              className="
                group relative h-14 px-10 rounded-full text-base font-semibold
                bg-black text-white border border-zinc-500
                shadow-[0_10px_40px_-12px_rgba(0,0,0,0.3)]
                shadow-[inset_0_10px_20px_rgba(255,255,255,0.4),_inset_0_1px_0_0_rgba(255,255,255,0.9),_inset_2px_0_4px_rgba(255,255,255,0.15),_inset_-2px_0_4px_rgba(255,255,255,0.15)]
                hover:scale-[1.02] active:scale-[0.98]
                transition-all duration-500
              "
            >
              <span className="relative z-10 flex items-center gap-2">
                  Démarrer un projet
                  <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </Link>
          
          <Link href="/projets">
            <button 
              variant="outline" 
              size="lg" 
              className="h-14 px-8 rounded-full text-base font-medium bg-white/50 backdrop-blur-sm border-black/5 hover:bg-white transition-all shadow-sm"
            >
              <Globe className="mr-2 size-4 text-muted-foreground" />
              Voir l'impact
            </button>
          </Link>
        </div>
      </main>
    </div>
  )
}