"use client"

import Link from "next/link"
import { Sparkles, Menu, X, Linkedin, Mail, Phone, GraduationCap } from "lucide-react"
import { useState, useEffect, useRef } from "react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const contactRef = useRef<HTMLDivElement>(null)

  // Fermer le popup si clic dehors
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (contactRef.current && !contactRef.current.contains(event.target as Node)) {
        setContactOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  // Style exact du bouton (Glossy/Apple)
  const glossyButtonStyle = "relative rounded-full px-6 h-10 text-[11px] font-bold uppercase tracking-wider bg-black text-white border border-zinc-800/50 shadow-[inset_0_4px_8px_rgba(255,255,255,0.25),_inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[inset_0_5px_12px_rgba(255,255,255,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-3xl rounded-full border border-white/20 bg-white/60 backdrop-blur-2xl shadow-[0_8px_32px_rgba(0,0,0,0.04)] px-3 py-2 flex items-center justify-between transition-all duration-300 hover:bg-white/70">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 pl-2 cursor-pointer z-50">
            <div className="size-8 rounded-full bg-black flex items-center justify-center shadow-lg shadow-black/10">
                <Sparkles className="size-4 text-white" />
            </div>
            <span className="font-bold text-base tracking-tight text-black hidden sm:block">Vizion.</span>
        </Link>

        {/* BADGE ALTERNANCE (Desktop) — Animé */}
        <div className="hidden lg:flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-3 py-1 backdrop-blur-md absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0 transition-colors hover:bg-black/10">
          <GraduationCap className="size-3 text-black" />
          <span className="text-[9px] font-bold tracking-wider text-black/80 uppercase whitespace-nowrap">Recherche alternance</span>
          <span className="relative flex size-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full size-2 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
          </span>
        </div>

        {/* LIENS DESKTOP (Cachés sur mobile) */}
        <div className="hidden md:flex items-center gap-1">
            <Link href="/projets" className="px-4 py-2 text-sm font-medium text-zinc-600 rounded-full hover:text-black hover:bg-black/5 transition-all duration-200">
                Projets
            </Link>
            <Link href="/agence" className="px-4 py-2 text-sm font-medium text-zinc-600 rounded-full hover:text-black hover:bg-black/5 transition-all duration-200">
                L'Agence
            </Link>
            <Link href="/services" className="px-4 py-2 text-sm font-medium text-zinc-600 rounded-full hover:text-black hover:bg-black/5 transition-all duration-200">
                Services
            </Link>
        </div>

        {/* ACTIONS DROITE */}
        <div className="flex items-center gap-2 relative" ref={contactRef}>
            
            {/* BOUTON CONTACT → Popup desktop */}
            <div className="hidden sm:block relative">
              <button 
                onClick={() => setContactOpen(!contactOpen)}
                className={glossyButtonStyle}
              >
                Contact
              </button>

              {/* MINI POPUP */}
              {contactOpen && (
                <div className="absolute right-0 top-12 w-64 bg-white/90 backdrop-blur-2xl border border-black/10 rounded-2xl shadow-[0_20px_60px_-10px_rgba(0,0,0,0.15)] p-4 animate-in fade-in slide-in-from-top-2 duration-200 z-50">
                  <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-zinc-400 mb-3">Me contacter</p>
                  
                  <div className="flex flex-col gap-2">
                    <a 
                      href="https://linkedin.com/in/marvin-artic"
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-black/5 transition-colors group"
                    >
                      <div className="size-8 rounded-full bg-[#0A66C2]/10 flex items-center justify-center group-hover:bg-[#0A66C2]/20 transition-colors">
                        <Linkedin className="size-4 text-[#0A66C2]" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-black">LinkedIn</p>
                        <p className="text-[10px] text-zinc-400">Marvin Artic</p>
                      </div>
                    </a>

                    <a 
                      href="mailto:marvinartic@gmail.com"
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-black/5 transition-colors group"
                    >
                      <div className="size-8 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                        <Mail className="size-4 text-black" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-black">Email</p>
                        <p className="text-[10px] text-zinc-400">marvinartic@gmail.com</p>
                      </div>
                    </a>

                    <a 
                      href="tel:+33750159927"
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-black/5 transition-colors group"
                    >
                      <div className="size-8 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                        <Phone className="size-4 text-black" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-black">Téléphone</p>
                        <p className="text-[10px] text-zinc-400">07 50 15 99 27</p>
                      </div>
                    </a>
                  </div>

                  <div className="mt-3 pt-3 border-t border-black/5">
                    <p className="text-[9px] text-zinc-400 text-center font-medium">Disponible pour alternance — rentrée 2026</p>
                  </div>
                </div>
              )}
            </div>

            {/* BOUTON MENU BURGER (Mobile uniquement) */}
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden size-10 flex items-center justify-center rounded-full bg-black/5 text-black hover:bg-black/10 transition-colors z-50"
            >
              {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
        </div>
      </nav>

      {/* MENU MOBILE OVERLAY (Plein écran sur mobile) */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl pt-32 px-6 animate-in fade-in slide-in-from-top-5 duration-300 flex flex-col gap-8 md:hidden">

            {/* BADGE ALTERNANCE (Mobile) — Noir */}
            <div className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-4 py-2 w-fit">
              <GraduationCap className="size-4 text-black" />
              <span className="text-[10px] font-bold tracking-wider text-black/80 uppercase">En recherche d'alternance</span>
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full size-2 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
              </span>
            </div>

            <nav className="flex flex-col gap-6">
              <Link href="/projets" onClick={() => setIsOpen(false)} className="text-4xl font-bold tracking-tighter text-black">
                  Nos Projets
              </Link>
              <Link href="/agence" onClick={() => setIsOpen(false)} className="text-4xl font-bold tracking-tighter text-black">
                  L'Agence
              </Link>
              <Link href="/services" onClick={() => setIsOpen(false)} className="text-4xl font-bold tracking-tighter text-black">
                  Services
              </Link>
            </nav>

            {/* ICÔNES SOCIALES */}
            <div className="flex items-center gap-4 mt-4">
              <a 
                href="https://linkedin.com/in/marvin-artic" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex size-12 items-center justify-center rounded-full bg-black/5 border border-black/10 text-black hover:bg-black hover:text-white transition-all duration-300"
              >
                <Linkedin className="size-5" />
              </a>
              <a 
                href="mailto:marvinartic@gmail.com"
                className="flex size-12 items-center justify-center rounded-full bg-black/5 border border-black/10 text-black hover:bg-black hover:text-white transition-all duration-300"
              >
                <Mail className="size-5" />
              </a>
              <a 
                href="tel:+33750159927"
                className="flex size-12 items-center justify-center rounded-full bg-black/5 border border-black/10 text-black hover:bg-black hover:text-white transition-all duration-300"
              >
                <Phone className="size-5" />
              </a>
            </div>

            <div className="mt-auto pb-12">
               <Link href="/contact" onClick={() => setIsOpen(false)}>
                  <button className={`${glossyButtonStyle} w-full h-14 text-sm`}>
                      Démarrer un projet
                  </button>
               </Link>
            </div>
        </div>
      )}

      {/* Animations CSS custom */}
      <style jsx>{`
        @keyframes ping-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.3; transform: scale(1.5); }
        }
        .animate-ping-slow {
          animation: ping-slow 2s ease-in-out infinite;
        }
        @keyframes badge-pulse {
          0%, 100% { box-shadow: 0 0 0 0 rgba(0,0,0,0.08); }
          50% { box-shadow: 0 0 0 4px rgba(0,0,0,0.04); }
        }
        .animate-badge-pulse {
          animation: badge-pulse 3s ease-in-out infinite;
        }
      `}</style>
    </>
  )
}