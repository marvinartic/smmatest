"use client"

import { Zap, Code2, Cpu, Sparkles, Layers, ShieldCheck } from "lucide-react"

export function FeaturesSection() {
  return (
    <section className="relative w-full bg-[#050505] text-white py-24 md:py-32 overflow-hidden border-t border-white/5">
      
      {/* Lueur d'arrière plan */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-zinc-800 rounded-full blur-[120px] opacity-20 pointer-events-none z-0" />

      <div className="container relative z-10 mx-auto px-4 max-w-6xl">
        
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* TEXTE GAUCHE (Refined Premium Typography) */}
          <div className="lg:w-5/12 flex flex-col justify-center text-center lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md mx-auto lg:mx-0">
              <Sparkles className="size-3.5 text-zinc-300" />
              <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-300 uppercase">
                Le Standard Vizion
              </span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 leading-[1.1]">
              L'excellence,<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-500 to-zinc-700">
                sous le capot.
              </span>
            </h2>
            
            <p className="text-lg text-zinc-400 font-medium leading-relaxed max-w-md mx-auto lg:mx-0">
              Un design époustouflant est inutile sans un moteur robuste.  Nous construisons sur des architectures modernes, performantes et extrêmement sécurisées.
            </p>
          </div>

          {/* GRILLE DROITE (Premium Glassmorphism Bento) */}
          <div className="lg:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 w-full">
            
            <div className="group relative overflow-hidden p-8 rounded-[2rem] bg-zinc-900/40 border border-white/10 hover:border-white/20 hover:bg-zinc-800/60 transition-all duration-500">
               <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="relative z-10">
                 <div className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner border border-white/5">
                   <Cpu className="size-6" />
                 </div>
                 <h3 className="text-xl font-bold mb-2">Next.js & React</h3>
                 <p className="text-sm text-zinc-400 leading-relaxed font-medium">L'infrastructure web moderne utilisée par Vercel et Netflix. Chargement instantané et SEO optimisé.</p>
               </div>
            </div>

            <div className="group relative overflow-hidden p-8 rounded-[2rem] bg-zinc-900/40 border border-white/10 hover:border-white/20 hover:bg-zinc-800/60 transition-all duration-500">
               <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="relative z-10">
                 <div className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner border border-white/5">
                   <Zap className="size-6" />
                 </div>
                 <h3 className="text-xl font-bold mb-2">Animations 60 FPS</h3>
                 <p className="text-sm text-zinc-400 leading-relaxed font-medium">Des micro-interactions ultra-fluides, optimisées matériellement, qui donnent vie à votre marque.</p>
               </div>
            </div>

            <div className="group relative overflow-hidden p-8 rounded-[2rem] bg-zinc-900/40 border border-white/10 hover:border-white/20 hover:bg-zinc-800/60 transition-all duration-500">
               <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               <div className="relative z-10">
                 <div className="mb-6 inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-white shadow-inner border border-white/5">
                   <Layers className="size-6" />
                 </div>
                 <h3 className="text-xl font-bold mb-2">CMS Sur-Mesure</h3>
                 <p className="text-sm text-zinc-400 leading-relaxed font-medium">Plateforme d'administration Headless (Sanity/Strapi) intuitive. Vous gérez votre contenu en toute liberté.</p>
               </div>
            </div>

            <div className="group relative overflow-hidden p-8 rounded-[2rem] bg-white text-black border border-white/10 hover:scale-[1.02] transition-all duration-500 flex flex-col justify-center">
                 <div className="flex items-center gap-3 mb-4">
                   <div className="size-8 rounded-full bg-black flex items-center justify-center text-white"><ShieldCheck className="size-4" /></div>
                   <h3 className="text-xl font-bold">Sécurité Absolue</h3>
                 </div>
                 <ul className="space-y-3">
                   <li className="flex items-center gap-2 text-sm font-bold text-zinc-600"><span className="size-1.5 rounded-full bg-black"></span>Architecture Serverless</li>
                   <li className="flex items-center gap-2 text-sm font-bold text-zinc-600"><span className="size-1.5 rounded-full bg-black"></span>APIs Protégées (JWT)</li>
                   <li className="flex items-center gap-2 text-sm font-bold text-zinc-600"><span className="size-1.5 rounded-full bg-black"></span>Base de données chiffrée</li>
                 </ul>
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}