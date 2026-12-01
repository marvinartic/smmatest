"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUpRight, MoveRight } from "lucide-react"

export function FeaturedWork() {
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
    <section ref={sectionRef} className="relative w-full bg-white py-32">
      <div className="container mx-auto px-4 max-w-6xl">

        {/* HEADER */}
        <div className="mb-16 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className={`mb-4 text-4xl font-bold tracking-tighter md:text-5xl lg:text-6xl text-black transition-all duration-700 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              L'excellence <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-orange-400">
                en pixel et en code.
              </span>
            </h2>
            <p className={`text-lg text-muted-foreground transition-all duration-700 delay-100 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              Une sélection de nos architectures récentes. Des plateformes robustes, de l'automatisation IA et des dashboards sur-mesure.
            </p>
          </div>

          <div className={`transition-all duration-700 delay-200 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
            <button className="hidden items-center gap-2 rounded-full px-4 py-2 text-base font-medium text-black transition-colors hover:bg-black/5 md:flex">
              Études de cas
              <MoveRight className="size-4" />
            </button>
          </div>
        </div>

        {/* 
          GRILLE BENTO :
          - Desktop (md+) : 12 colonnes, auto-rows 450px
          - Mobile : layout asymétrique avec le premier projet grand (2/3 hauteur) 
            puis deux petits côte à côte, puis 1 grand en bas
        */}
        <div className="grid grid-cols-12 gap-4 md:gap-6 md:auto-rows-[450px]">

          {/* PROJET 1 : AKUABA 
              Mobile: col-span-12, h-[340px]
              Desktop: col-span-7, auto height */}
          <a
            href="https://akuaba.org/de"
            target="_blank"
            rel="noopener noreferrer"
            className={`col-span-12 md:col-span-7 block group relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-zinc-100 border border-black/5 h-[340px] md:h-auto md:min-h-0 transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
          >
            <div className="absolute inset-0 bg-zinc-200/80 md:group-hover:opacity-0 transition-opacity duration-500 z-0 flex items-center justify-center">
              <span className="text-zinc-400 font-medium">Aperçu Akuaba</span>
            </div>
            <img src="/videos/akuaba.webp" alt="Akuaba preview" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 z-0" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 md:opacity-0 transition-opacity duration-500 md:group-hover:opacity-100 z-10" />

            <div className="absolute bottom-0 left-0 p-6 md:p-12 w-full z-20">
              <div className="mb-3 md:mb-4 flex flex-wrap items-center gap-2 opacity-100 md:opacity-0 transform md:translate-y-4 transition-all duration-500 md:group-hover:opacity-100 md:group-hover:translate-y-0 delay-100">
                <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-md border border-white/10 uppercase">Web App</span>
                <span className="rounded-full bg-purple-500/30 px-3 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-md border border-purple-500/20 uppercase">Multilingue</span>
                <span className="rounded-full bg-emerald-500/30 px-3 py-1 text-[10px] font-bold tracking-wider text-white backdrop-blur-md border border-emerald-500/20 uppercase">Dons Intégrés</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-bold text-white md:text-black md:group-hover:text-white transition-colors duration-500">Akuaba.</h3>
              <p className="mt-1 md:mt-2 text-zinc-300 md:text-zinc-500 md:group-hover:text-zinc-300 transition-colors duration-500 line-clamp-2 font-medium max-w-md text-sm md:text-base">Plateforme pour une association germano-africaine. Front-end avancé, dons intégrés (PayPal, Stripe, IBAN) et système d'emailing.</p>
            </div>
            <div className="absolute top-5 right-5 md:top-8 md:right-8 md:translate-x-10 opacity-100 md:opacity-0 transition-all duration-500 md:group-hover:translate-x-0 md:group-hover:opacity-100 z-30">
              <div className="flex size-10 md:size-12 items-center justify-center rounded-full bg-white text-black shadow-lg hover:scale-110 transition-transform"><ArrowUpRight className="size-4 md:size-5" /></div>
            </div>
          </a>

          {/* PROJET 2 : HEALTHAI
              Mobile: col-span-12, h-[280px]
              Desktop: col-span-5 */}
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className={`col-span-12 md:col-span-5 block group relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-zinc-900 border border-black/10 h-[280px] md:h-auto md:min-h-0 transition-all duration-1000 delay-400 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
          >
            <div className="absolute inset-0 bg-zinc-800 md:group-hover:opacity-0 transition-opacity duration-500 z-0 flex items-center justify-center"><span className="text-zinc-500 font-medium">Aperçu HealthAI</span></div>
            <img src="/healthai.png" alt="HealthAI preview" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 md:opacity-0 transition-opacity duration-500 md:group-hover:opacity-100 z-10" />

            <div className="absolute bottom-0 left-0 p-6 md:p-10 w-full z-20">
              <div className="mb-3 flex flex-wrap items-center gap-2 opacity-100 md:opacity-0 transform md:translate-y-4 transition-all duration-500 md:group-hover:opacity-100 md:group-hover:translate-y-0 delay-100">
                <span className="rounded-full bg-emerald-500/30 px-3 py-1 text-[10px] font-bold tracking-wider text-emerald-200 backdrop-blur-md border border-emerald-500/20 uppercase">ETL Pipeline</span>
                <span className="rounded-full bg-blue-500/30 px-3 py-1 text-[10px] font-bold tracking-wider text-blue-200 backdrop-blur-md border border-blue-500/20 uppercase">Docker</span>
                <span className="rounded-full bg-orange-500/30 px-3 py-1 text-[10px] font-bold tracking-wider text-orange-200 backdrop-blur-md border border-orange-500/20 uppercase">API REST</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">HealthAI Coach.</h3>
              <p className="mt-1 md:mt-2 text-zinc-300 font-medium line-clamp-2 text-sm">Pipeline ETL Python, API REST FastAPI (29 endpoints), dashboard React & PostgreSQL 15 — conteneurisé via Docker.</p>
            </div>
            <div className="absolute top-5 right-5 md:top-8 md:right-8 md:translate-x-10 opacity-100 md:opacity-0 transition-all duration-500 md:group-hover:translate-x-0 md:group-hover:opacity-100 z-30">
              <div className="flex size-10 md:size-12 items-center justify-center rounded-full bg-white text-black shadow-lg hover:scale-110 transition-transform"><ArrowUpRight className="size-4 md:size-5" /></div>
            </div>
          </a>

          {/* RANGÉE DU BAS : Avisgood + Tom Gaillard côte à côte sur mobile aussi */}

          {/* PROJET 3 : AVISGOOD
              Mobile: col-span-6, h-[220px]  (côte à côte avec Tom Gaillard)
              Desktop: col-span-5 */}
          <a
            href="https://avisgood.com/"
            target="_blank"
            rel="noopener noreferrer"
            className={`col-span-6 md:col-span-5 block group relative overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] bg-zinc-100 border border-black/5 h-[220px] md:h-auto md:min-h-0 transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
          >
            <div className="absolute inset-0 bg-zinc-200/80 md:group-hover:opacity-0 transition-opacity duration-500 z-0 flex items-center justify-center"><span className="text-zinc-400 font-medium text-xs">Aperçu Avisgood</span></div>
            <img src="/videos/avisgood.webp" alt="Avisgood preview" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 z-10" />

            <div className="absolute bottom-0 left-0 p-4 md:p-10 w-full z-20">
              {/* Tags — visibles sur desktop au hover, toujours visibles mobile */}
              <div className="mb-2 flex flex-wrap items-center gap-1.5 opacity-100 md:opacity-0 transform md:translate-y-4 transition-all duration-500 md:group-hover:opacity-100 md:group-hover:translate-y-0 delay-100">
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[9px] font-bold tracking-wider text-white backdrop-blur-md border border-white/10 uppercase">SEO</span>
                <span className="rounded-full bg-blue-500/30 px-2 py-0.5 text-[9px] font-bold tracking-wider text-white backdrop-blur-md border border-blue-500/20 uppercase">UX</span>
              </div>
              <h3 className="text-xl md:text-3xl font-bold text-white md:text-black md:group-hover:text-white transition-colors">Avisgood.</h3>
              <p className="mt-1 text-[11px] md:text-sm text-zinc-300 md:text-zinc-500 md:group-hover:text-zinc-300 transition-colors font-medium line-clamp-1">Plateforme d'Avis & UX de Confiance</p>
            </div>
            <div className="absolute top-4 right-4 md:top-8 md:right-8 md:translate-x-4 opacity-100 md:opacity-0 transition-all duration-300 md:group-hover:translate-x-0 md:group-hover:opacity-100 z-30">
              <div className="flex size-8 md:size-12 items-center justify-center rounded-full bg-white text-black shadow-md hover:scale-110 transition-transform"><ArrowUpRight className="size-3 md:size-4" /></div>
            </div>
          </a>

          {/* PROJET 4 : TOM GAILLARD
              Mobile: col-span-6, h-[220px] (côte à côte avec Avisgood)
              Desktop: col-span-7 */}
          <a
            href="https://tomgaillard.fr/"
            target="_blank"
            rel="noopener noreferrer"
            className={`col-span-6 md:col-span-7 block group relative overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] bg-black border border-black/10 h-[220px] md:h-auto md:min-h-0 transition-all duration-1000 delay-600 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}
          >
            <div className="absolute inset-0 bg-zinc-900 md:group-hover:opacity-0 transition-opacity duration-500 z-0 flex items-center justify-center"><span className="text-zinc-700 font-medium text-xs">Aperçu Tom Gaillard</span></div>
            <img src="/videos/tomgaillard.webp" alt="Tom Gaillard preview" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent opacity-80 md:opacity-0 transition-opacity duration-500 md:group-hover:opacity-100 z-10" />

            <div className="absolute bottom-0 left-0 p-4 md:p-12 w-full z-20">
              <div className="mb-2 md:mb-4 flex flex-wrap items-center gap-1.5 md:gap-2 opacity-100 md:opacity-0 transform md:translate-y-4 transition-all duration-500 md:group-hover:opacity-100 md:group-hover:translate-y-0 delay-100">
                <span className="rounded-full bg-white/10 px-2 md:px-3 py-0.5 md:py-1 text-[9px] md:text-[10px] font-bold tracking-wider text-white backdrop-blur-md border border-white/5 uppercase">Personal Branding</span>
              </div>
              <h3 className="text-xl md:text-4xl font-bold text-white">Tom Gaillard.</h3>
              <p className="mt-1 md:mt-2 text-zinc-400 font-medium max-w-md text-[11px] md:text-base line-clamp-1">Front-end Créatif. Design sur-mesure et animations 60 FPS.</p>
            </div>
            <div className="absolute top-4 right-4 md:top-8 md:right-8 md:translate-x-4 opacity-100 md:opacity-0 transition-all duration-300 md:group-hover:translate-x-0 md:group-hover:opacity-100 z-30">
              <div className="flex size-8 md:size-12 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md border border-white/10 hover:bg-white hover:text-black transition-all"><ArrowUpRight className="size-3 md:size-4" /></div>
            </div>
          </a>

        </div>
      </div>
    </section>
  )
}