import { ArrowRight, Code2, Sparkles, Download, GraduationCap, BookOpen, Clock, Search, Briefcase, Mail, MapPin } from "lucide-react"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function AgencePage() {
  return (
    <main className="bg-black min-h-screen text-white selection:bg-white/20">
      
      {/* --- 1. HERO : EN PAUSE --- */}
      <section className="relative pt-40 pb-32 px-4 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-white/5 rounded-full blur-[120px] pointer-events-none z-0" />
        
        <div className="container relative z-10 mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 backdrop-blur-md">
            <GraduationCap className="size-3 text-emerald-300" />
            <span className="text-[10px] font-bold tracking-[0.2em] text-emerald-300 uppercase">
              En recherche d'alternance
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-8 leading-[1.05]">
            L'agence est <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">
              en stand-by.
            </span>
          </h1>
          <p className="text-xl text-zinc-400 font-medium leading-relaxed max-w-2xl mx-auto">
            Le lead dev est actuellement en recherche d'alternance pour un poste de <span className="text-white font-semibold">développeur Front-end / Full-Stack / IA / Back-end</span>. L'agence reprendra ses activités prochainement.
          </p>
        </div>
      </section>

      {/* --- 2. RAISONS DU STAND-BY --- */}
      <section className="py-24 bg-zinc-50 text-black rounded-t-[3rem] md:rounded-t-[4rem] relative overflow-hidden">
        {/* Motif subtil d'arrière-plan */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] z-0"></div>

        <div className="container relative z-10 mx-auto px-4 max-w-6xl">
          
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">Pourquoi cette pause ?</h2>
            <p className="text-lg text-zinc-500 max-w-2xl mx-auto font-medium">
              L'agence Vizion est temporairement mise en pause. Voici les raisons principales et ce que cela implique pour l'avenir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-5xl mx-auto mb-24">
            
            <div className="group p-8 rounded-[2.5rem] bg-white border border-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 shadow-sm border border-emerald-100/50">
                  <Search className="size-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">Recherche d'alternance</h3>
                <p className="text-zinc-600 font-medium leading-relaxed text-sm">
                  Actuellement à la recherche d'une alternance en développement Front-end, Full-Stack, IA ou Back-end pour la rentrée 2026. Priorité absolue sur ce nouvel objectif.
                </p>
              </div>
            </div>

            <div className="group p-8 rounded-[2.5rem] bg-white border border-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 shadow-sm border border-blue-100/50">
                  <BookOpen className="size-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">Examens de fin d'année</h3>
                <p className="text-zinc-600 font-medium leading-relaxed text-sm">
                  La priorité est donnée aux examens finaux et à la validation du cursus universitaire en cours. Une étape clé avant de reprendre de nouveaux projets clients.
                </p>
              </div>
            </div>

            <div className="group p-8 rounded-[2.5rem] bg-white border border-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_50px_rgb(0,0,0,0.1)] hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-orange-100 rounded-full blur-[50px] -translate-y-1/2 translate-x-1/2 opacity-50 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="mb-6 inline-flex size-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 shadow-sm border border-orange-100/50">
                  <Clock className="size-6" />
                </div>
                <h3 className="text-xl font-bold mb-3 tracking-tight">Focus & Qualité</h3>
                <p className="text-zinc-600 font-medium leading-relaxed text-sm">
                  Entre les études et la recherche, le temps disponible ne permet pas de garantir le "Standard Vizion" sur de nouveaux projets clients à l'instant T.
                </p>
              </div>
            </div>
          </div>

          {/* CARTE PROFIL - LEAD DEV (ID Card Style) */}
          <div className="max-w-4xl mx-auto rounded-[3rem] bg-white border border-black/5 shadow-[0_20px_60px_rgba(0,0,0,0.08)] relative overflow-hidden">
            {/* Décoration asymétrique type badge holographique */}
            <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600" />
            <div className="absolute -right-20 -top-20 w-64 h-64 bg-zinc-100 rounded-full blur-[60px] pointer-events-none" />

            <div className="p-8 md:p-12 lg:p-16 flex flex-col md:flex-row gap-10 md:gap-16 items-start relative z-10">
              
              <div className="flex-shrink-0 w-full md:w-auto flex flex-col gap-6 items-center md:items-start">
                <div className="size-32 rounded-[2rem] bg-black text-white flex items-center justify-center shadow-xl shadow-black/20 shrink-0 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <Code2 className="size-16 relative z-10" />
                </div>
                
                <div className="flex flex-col gap-3 w-full">
                  <div className="flex items-center gap-3 text-sm font-semibold text-zinc-600 bg-zinc-50 px-4 py-2 rounded-xl border border-zinc-100 w-full md:w-auto">
                    <MapPin className="size-4 text-zinc-400" /> Paris & Télétravail
                  </div>
                  <div className="flex items-center gap-3 text-sm font-semibold text-zinc-600 bg-zinc-50 px-4 py-2 rounded-xl border border-zinc-100 w-full md:w-auto">
                    <Briefcase className="size-4 text-zinc-400" /> Rythme Alternance
                  </div>
                  <a href="mailto:marvinartic@gmail.com" className="flex items-center gap-3 text-sm font-semibold text-black bg-zinc-100 px-4 py-2 rounded-xl border border-zinc-200 w-full md:w-auto hover:bg-black hover:text-white transition-colors cursor-pointer">
                    <Mail className="size-4" /> marvinartic@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex-1 w-full flex flex-col gap-6">
                <div>
                  <h3 className="text-3xl md:text-4xl font-bold mb-2 tracking-tight">Marvin Artic</h3>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 mb-6">
                    <span className="size-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-bold tracking-wider text-emerald-700 uppercase">Lead Dev / Dispo Alternance</span>
                  </div>
                  
                  <p className="text-zinc-600 font-medium leading-relaxed text-lg mb-8">
                    Développeur passionné par la traduction de processus complexes en interfaces performantes. Conception d'architectures robustes (Next.js, FastAPI, PostgreSQL), pipelines ETL, et conteneurisation Docker. J'optimise chaque pixel pour offrir l'expérience la plus fluide possible.
                  </p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-100"><Sparkles className="size-4 flex-shrink-0 text-blue-600"/><span className="text-xs font-bold text-zinc-800">Next.js / React 19 / TS</span></div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-100"><Code2 className="size-4 flex-shrink-0 text-orange-500"/><span className="text-xs font-bold text-zinc-800">Python / FastAPI / Docker</span></div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-100"><ArrowRight className="size-4 flex-shrink-0 text-emerald-500"/><span className="text-xs font-bold text-zinc-800">Data Engineering (ETL)</span></div>
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-zinc-50 border border-zinc-100"><Search className="size-4 flex-shrink-0 text-purple-600"/><span className="text-xs font-bold text-zinc-800">UX/UI Design & SEO Logic</span></div>
                </div>

                <div className="pt-2">
                  <a 
                    href="/cvmarvinartic.pdf" 
                    download
                    className="
                      group relative flex w-full sm:inline-flex items-center justify-center gap-3 h-14 px-10 rounded-full text-sm font-bold uppercase tracking-wider
                      bg-black text-white border border-zinc-800/50
                      shadow-[inset_0_4px_8px_rgba(255,255,255,0.25),_inset_0_1px_1px_rgba(255,255,255,0.4)]
                      hover:shadow-[inset_0_5px_12px_rgba(255,255,255,0.35)]
                      hover:scale-[1.02] active:scale-[0.98]
                      transition-all duration-300
                    "
                  >
                    <Download className="size-5 group-hover:-translate-y-1 transition-transform" />
                    <span>Télécharger mon CV</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* --- 3. CE SITE FAIT OFFICE DE PORTFOLIO --- */}
      <section className="py-32 bg-white text-black relative z-10 border-t border-zinc-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-1.5">
            <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
              La vitrine Vizion
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-8">Ce site, c'est mon portfolio.</h2>
          <p className="text-xl text-zinc-500 font-medium leading-relaxed mb-12">
            Chaque projet présenté ici a été pensé, architecturé et développé par mes soins. Du design UX sur Figma au déploiement des conteneurs backend en production.
          </p>
          <Link href="/projets">
            <button className="
              group relative inline-flex items-center justify-center gap-3 h-14 px-10 rounded-full text-sm font-bold uppercase tracking-wider
              bg-black text-white border border-zinc-800/50
              shadow-[inset_0_4px_8px_rgba(255,255,255,0.25),_inset_0_1px_1px_rgba(255,255,255,0.4)]
              hover:shadow-[inset_0_5px_12px_rgba(255,255,255,0.35)]
              hover:scale-[1.02] active:scale-[0.98]
              transition-all duration-300
            ">
              <span>Explorer mes compétences</span>
              <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}