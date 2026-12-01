"use client"

import { LayoutTemplate, Search, LineChart } from "lucide-react"

export function SolutionSection() {
  return (
    <section className="relative w-full bg-white text-black pb-32">
      
      <div className="h-40 w-full bg-gradient-to-b from-black via-zinc-900 to-white absolute top-0 left-0 z-0"></div>

      <div className="container relative z-10 mx-auto px-4 max-w-6xl pt-32 md:pt-48">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start relative">
          
          <div className="lg:col-span-5 lg:sticky lg:top-40 mb-12 lg:mb-0">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.05]">
              Pas juste un site.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-orange-400">
                Un actif.
              </span>
            </h2>
            <p className="text-lg text-zinc-500 leading-relaxed font-medium max-w-md">
              Nous ne faisons pas de simples "vitrines". Nous concevons des machines à vendre, propulsées par une ingénierie lourde et une psychologie millimétrée.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6 pb-32">
            
            {/* CARTE 1 : DESIGN & BACK-END */}
            <div className="sticky top-40 z-10 w-full rounded-[2.5rem] bg-zinc-50 border border-black/5 p-8 md:p-12 shadow-xl shadow-black/5 transition-all duration-500 hover:-translate-y-1">
              <div className="mb-6 inline-flex p-4 rounded-2xl bg-white text-blue-600 shadow-sm border border-black/5">
                <LayoutTemplate className="size-8" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-black">Ingénierie & Design</h3>
              <p className="text-zinc-600 leading-relaxed text-lg font-medium">
                De la Web App complexe (SaaS, E-commerce, systèmes de réservation) à l'interface premium. Nous allions un back-end robuste à un front-end qui capture l'attention en 0.05s.
              </p>
            </div>

            {/* CARTE 2 : SEO & REVENUS */}
            <div className="sticky top-48 z-20 w-full rounded-[2.5rem] bg-zinc-100 border border-black/5 p-8 md:p-12 shadow-2xl shadow-black/10 transition-all duration-500 hover:-translate-y-1">
              <div className="mb-6 inline-flex p-4 rounded-2xl bg-white text-purple-600 shadow-sm border border-black/5">
                <Search className="size-8" />
              </div>
              <h3 className="text-3xl font-bold mb-4 text-black">SEO & Domination</h3>
              <p className="text-zinc-600 leading-relaxed text-lg font-medium">
                Être en page 2, c'est ne pas exister. Notre code dicte l'algorithme de Google. Vous passez devant vos concurrents, et ce référencement se transforme directement en chiffre d'affaires.
              </p>
            </div>

            {/* CARTE 3 : PSYCHOLOGIE & UX */}
            <div className="sticky top-56 z-30 w-full rounded-[2.5rem] bg-white border border-orange-100 p-8 md:p-12 shadow-[0_20px_60px_-15px_rgba(249,115,22,0.15)] transition-all duration-500 hover:-translate-y-1">
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="mb-6 inline-flex p-4 rounded-2xl bg-orange-50 text-orange-500 shadow-sm border border-orange-100/50">
                  <LineChart className="size-8" />
                </div>
                <h3 className="text-3xl font-bold mb-4 text-black">Psychologie & Conversion</h3>
                <p className="text-zinc-600 leading-relaxed text-lg font-medium">
                  Nous ne plaçons rien au hasard. En utilisant les lois de l'UX, nous créons des tunnels fluides qui poussent psychologiquement vos visiteurs à la réservation ou à l'achat.
                </p>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}