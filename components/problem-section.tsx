"use client"

import { useEffect, useState, useRef } from "react"
import { ShieldAlert, TrendingDown, Timer, ArrowRight, Sparkles } from "lucide-react"

// --- COMPOSANT COMPTEUR (Inchangé) ---
function Counter({ value, duration = 2000, decimals = 0, suffix = "" }: { value: number, duration?: number, decimals?: number, suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting && !hasAnimated) setHasAnimated(true) }, { threshold: 0.1 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [hasAnimated])

  useEffect(() => {
    if (!hasAnimated) return
    let start = 0; const end = value; const totalFrames = 60; const stepTime = Math.abs(Math.floor(duration / totalFrames)); let currentFrame = 0
    const timer = setInterval(() => {
      currentFrame++; const progress = currentFrame / totalFrames; const ease = 1 - Math.pow(1 - progress, 3)
      const currentCount = start + (end - start) * ease
      if (currentFrame >= totalFrames) { setCount(end); clearInterval(timer) } else { setCount(currentCount) }
    }, stepTime)
    return () => clearInterval(timer)
  }, [hasAnimated, value, duration])

  return <span ref={ref}>{count.toFixed(decimals)}{suffix}</span>
}

export function ProblemSection() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative w-full bg-black pt-0 pb-32 text-white overflow-hidden">
      
      {/* TRANSITION */}
      <div className="h-24 w-full bg-gradient-to-b from-white via-black/90 to-black relative z-20"></div>

      {/* FOND ETOILÉ ULTRA DENSE */}
      <div className="absolute inset-0 top-0 z-0 pointer-events-none">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#222_1px,transparent_1px),linear-gradient(to_bottom,#222_1px,transparent_1px)] bg-[size:32px_32px] opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black opacity-80" />
          <div className="stars-layer animate-pulse-slow">
            {[...Array(50)].map((_, i) => (
              <div key={`star-${i}`} className="absolute bg-white rounded-full opacity-60" style={{ top: `${Math.random() * 100}%`, left: `${Math.random() * 100}%`, width: Math.random() > 0.8 ? '2px' : '1px', height: Math.random() > 0.8 ? '2px' : '1px', animationDelay: `${Math.random() * 5}s` }} />
            ))}
             <div className="absolute top-[15%] left-[10%] h-1 w-1 bg-blue-400/80 rounded-full blur-[1px]" />
             <div className="absolute top-[40%] right-[20%] h-1 w-1 bg-purple-400/80 rounded-full blur-[1px]" />
          </div>
      </div>

      <div className="container relative z-10 mx-auto px-4 max-w-6xl mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* --- COLONNE GAUCHE --- */}
          <div className={`flex flex-col items-start transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            
            {/* PILULE SPARKLES NOIR PROFOND */}
<div className="mb-8 inline-flex items-center gap-3 rounded-full border border-zinc-800 bg-black px-4 py-1.5 shadow-[inset_0_4px_8px_rgba(255,255,255,0.1),_inset_0_1px_1px_rgba(255,255,255,0.2)]">
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sparklesGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="50%" stopColor="#a855f7" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
    </defs>
    <path d="M9.937 15.5L12 21L14.063 15.5L19.5 13.437L14.063 11.374L12 5.874L9.937 11.374L4.5 13.437L9.937 15.5Z" fill="url(#sparklesGradient)" />
    <path d="M20 6L18.5 9L17 6L14 4.5L17 3L18.5 0L20 3L23 4.5L20 6Z" fill="url(#sparklesGradient)" opacity="0.8" />
  </svg>
  <span className="text-[11px] font-bold tracking-[0.15em] text-zinc-300 uppercase">
    Réalité du marché
  </span>
</div>

            {/* TEXTE SUR 2 LIGNES EXACTEMENT */}
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
              L'invisibilité est un <br />
              {/* Le mot Luxe brille, suivi du reste de la phrase */}
              <span className="relative inline-block pr-3">
                <span className="animate-text-shine bg-[linear-gradient(110deg,#666,45%,#fff,55%,#666)] bg-[length:250%_100%] bg-clip-text text-transparent">
                  luxe
                </span>
              </span>
              hors de prix.
            </h2>
            
            <p className="text-lg text-zinc-400 max-w-lg leading-relaxed font-medium mb-8">
              Dans une économie saturée, ne pas être vu, c'est disparaître. Votre design est votre seul levier pour stopper l'hémorragie de clients.
            </p>

            <div className="flex items-center gap-2 text-sm font-semibold text-white/80 group cursor-pointer hover:text-white transition-colors">
              <span>Découvrir l'audit gratuit</span>
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>


          {/* --- COLONNE DROITE : BENTO GRID --- */}
          <div className="grid grid-cols-2 gap-4">
            
            {/* CARTE 1 : TIMELINE */}
            <div className={`col-span-2 group relative overflow-hidden rounded-2xl bg-zinc-900/40 border border-white/10 p-6 hover:bg-zinc-900/60 transition-all duration-700 delay-100 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} animate-float-slow`}>
               <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-bold text-white tracking-tighter"><Counter value={0.05} duration={1000} decimals={2} suffix="s" /></span>
                    </div>
                    <p className="text-xs text-zinc-500 uppercase tracking-widest mt-1">Jugement éclair</p>
                  </div>
                  <div className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center text-blue-500 border border-white/5 shadow-inner">
                    <Timer className="size-5" />
                  </div>
               </div>
               <div className="mt-6 h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[10%] animate-pulse-width shadow-[0_0_10px_#3b82f6]"></div>
               </div>
               <p className="mt-3 text-xs text-zinc-400">Le temps pour convaincre avant le scroll.</p>
            </div>

            {/* CARTE 2 : CREDIBILITÉ */}
            <div className={`col-span-1 group relative overflow-hidden rounded-2xl bg-zinc-900/40 border border-white/10 p-5 hover:bg-zinc-900/60 transition-all duration-700 delay-200 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} animate-float-delayed`}>
               <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
               <div className="relative z-10">
                  <div className="mb-4 inline-flex p-2.5 rounded-full bg-zinc-800/50 text-purple-400 border border-white/5">
                    <ShieldAlert className="size-5" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-1"><Counter value={75} duration={1500} suffix="%" /></h3>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-wide">Crédibilité</p>
                  <p className="mt-2 text-xs text-zinc-400 leading-snug">Jugée uniquement sur le design UI.</p>
               </div>
            </div>

            {/* CARTE 3 : PERTE */}
            <div className={`col-span-1 group relative overflow-hidden rounded-2xl bg-[#080808] border border-white/10 p-5 hover:border-red-500/20 transition-all duration-700 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'} animate-float-slow`}>
               <div className="absolute -right-4 -top-4 h-24 w-24 bg-red-500/10 blur-[40px] rounded-full animate-pulse-slow"></div>
               <div className="relative z-10">
                  <div className="mb-4 inline-flex p-2.5 rounded-full bg-zinc-800/50 text-red-500 border border-white/5">
                    <TrendingDown className="size-5" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-1">∞</h3>
                  <p className="text-[10px] text-zinc-500 uppercase tracking-wide">Opportunités</p>
                  <p className="mt-2 text-xs text-zinc-400 leading-snug">Perdues à jamais chez la concurrence.</p>
               </div>
            </div>

          </div>

        </div>
      </div>

      <style jsx>{`
        @keyframes text-shine {
          0% { background-position: 0% 50%; }
          100% { background-position: 100% 50%; }
        }
        .animate-text-shine {
          animation: text-shine 4s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .animate-float-slow {
          animation: float 6s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 7s ease-in-out infinite 1s;
        }
        @keyframes pulse-width {
          0%, 100% { width: 5%; opacity: 0.5; }
          50% { width: 15%; opacity: 1; }
        }
        .animate-pulse-width {
          animation: pulse-width 2s ease-in-out infinite;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.7; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}