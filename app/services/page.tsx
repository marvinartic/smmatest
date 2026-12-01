"use client"

import { 
  Code2, Palette, LineChart, CheckCircle2, ArrowRight, 
  Database, Cpu, Layers, Globe, Zap, ShieldCheck, 
  Terminal, Search, Layout, Server, Smartphone,
  Container, BrainCircuit, Workflow
} from "lucide-react"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { useState, useEffect, useRef } from "react"

// --- COMPOSANT D'ANIMATION (Simple et fluide) ---
const ScrollReveal = ({ children }: { children: React.ReactNode }) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div 
      ref={ref} 
      className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      {children}
    </div>
  )
}

// --- ITEM FAQ ---
const FaqItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="border-b border-zinc-200 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)} 
        className="group flex w-full items-center justify-between py-6 text-left transition-all"
      >
        <span className="text-base md:text-lg font-semibold text-black group-hover:text-zinc-600 transition-colors">{question}</span>
        <span className={`transform transition-transform duration-300 text-black/40 group-hover:text-black ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
          <ArrowRight className="size-5" />
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'max-h-48 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
        <p className="text-zinc-600 leading-relaxed pr-8">{answer}</p>
      </div>
    </div>
  )
}

// Style glossy noir réutilisable
const glossyButtonStyle = "group relative inline-flex items-center justify-center gap-2 rounded-full px-10 h-14 text-[11px] font-bold uppercase tracking-widest bg-black text-white border border-zinc-800/50 shadow-[inset_0_4px_8px_rgba(255,255,255,0.25),_inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[inset_0_5px_12px_rgba(255,255,255,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState("site")

  // Données des offres
  const tabContent: any = {
    site: {
      title: "Le Site Actif",
      subtitle: "Vitrine & Acquisition",
      desc: "L'infrastructure idéale pour présenter votre activité et transformer vos visiteurs en clients. Ce n'est pas une simple vitrine, c'est un outil marketing connecté.",
      specs: [
        { label: "Frontend", val: "Next.js 15" },
        { label: "CMS", val: "Sanity (Headless)" },
        { label: "SEO", val: "Optimisé Google" },
        { label: "Performance", val: "Score 100/100" },
      ]
    },
    app: {
      title: "Web App & SaaS",
      subtitle: "Plateforme Métier",
      desc: "Développement d'outils complexes : espaces membres, tableaux de bord, systèmes de réservation. Une véritable application logicielle accessible via le navigateur.",
      specs: [
        { label: "Base de données", val: "PostgreSQL" },
        { label: "Auth", val: "JWT / NextAuth" },
        { label: "API", val: "FastAPI / REST" },
        { label: "Paiement", val: "Stripe / PayPal" },
      ]
    },
    run: {
      title: "Maintenance",
      subtitle: "Infra & Sécurité",
      desc: "Nous gérons l'infrastructure technique, les mises à jour de sécurité et les sauvegardes. Vous vous concentrez uniquement sur votre business.",
      specs: [
        { label: "Monitoring", val: "24/7" },
        { label: "Backups", val: "Quotidiens" },
        { label: "Support", val: "Prioritaire" },
        { label: "Rapport", val: "Mensuel" },
      ]
    }
  }

  return (
    <main className="bg-white min-h-screen text-black">
      
      {/* --- HERO SECTION --- */}
      <section className="pt-32 pb-16 px-4 text-center">
        <div className="container mx-auto max-w-4xl">
          <ScrollReveal>
             <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-black/5 px-4 py-1.5 backdrop-blur-md">
                <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-zinc-600">Catalogue & Solutions</span>
             </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
              L'infrastructure web <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">des leaders de demain.</span>
            </h1>
            
            <p className="text-lg text-zinc-500 font-medium leading-relaxed max-w-2xl mx-auto">
              Nous concevons des plateformes robustes et évolutives, pensées pour la performance, l'acquisition et l'automatisation.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* --- SÉLECTEUR D'ARCHITECTURE --- */}
      <section className="py-24 bg-zinc-50 border-y border-zinc-200/50 relative overflow-hidden">
        {/* Motif d'arrière-plan subtil */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] z-0 opacity-50"></div>

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
            
            {/* MENU DE GAUCHE */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              <h2 className="text-3xl font-bold mb-6 px-2 tracking-tight">Architectures</h2>
              
              <button 
                onClick={() => setActiveTab("site")} 
                className={`text-left px-6 py-5 rounded-[1.5rem] transition-all duration-300 flex items-center justify-between group ${activeTab === "site" ? "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-black/5" : "hover:bg-white/50 border border-transparent"}`}
              >
                <div>
                  <span className={`block text-lg font-bold ${activeTab === "site" ? "text-black" : "text-zinc-500"}`}>Site Vitrine</span>
                  <span className="text-xs font-medium text-zinc-400">Pour l'acquisition</span>
                </div>
                {activeTab === "site" && <ArrowRight className="size-5 text-black" />}
              </button>

              <button 
                onClick={() => setActiveTab("app")} 
                className={`text-left px-6 py-5 rounded-[1.5rem] transition-all duration-300 flex items-center justify-between group ${activeTab === "app" ? "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-black/5" : "hover:bg-white/50 border border-transparent"}`}
              >
                <div>
                  <span className={`block text-lg font-bold ${activeTab === "app" ? "text-black" : "text-zinc-500"}`}>Web App / SaaS</span>
                  <span className="text-xs font-medium text-zinc-400">Pour le métier</span>
                </div>
                {activeTab === "app" && <ArrowRight className="size-5 text-black" />}
              </button>

              <button 
                onClick={() => setActiveTab("run")} 
                className={`text-left px-6 py-5 rounded-[1.5rem] transition-all duration-300 flex items-center justify-between group ${activeTab === "run" ? "bg-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-black/5" : "hover:bg-white/50 border border-transparent"}`}
              >
                <div>
                  <span className={`block text-lg font-bold ${activeTab === "run" ? "text-black" : "text-zinc-500"}`}>Maintenance</span>
                  <span className="text-xs font-medium text-zinc-400">Pour la sérénité</span>
                </div>
                {activeTab === "run" && <ArrowRight className="size-5 text-black" />}
              </button>
            </div>

            {/* CONTENU DE DROITE */}
            <div className="lg:col-span-8">
              <div key={activeTab} className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-black/5 animate-in fade-in slide-in-from-right-4 duration-500 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-100 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2 pointer-events-none opacity-50 transition-opacity duration-500 group-hover:opacity-100" />
                 
                 <div className="flex flex-col gap-8 relative z-10">
                    <div className="flex items-start justify-between">
                       <div>
                         <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-[0.2em] mb-3 block">{tabContent[activeTab].subtitle}</span>
                         <h3 className="text-3xl md:text-5xl font-bold text-black tracking-tight">{tabContent[activeTab].title}</h3>
                       </div>
                       <div className="hidden md:flex size-14 items-center justify-center rounded-2xl bg-zinc-50 border border-zinc-100 shadow-sm">
                          {activeTab === "site" && <Globe className="size-6 text-black"/>}
                          {activeTab === "app" && <Database className="size-6 text-black"/>}
                          {activeTab === "run" && <ShieldCheck className="size-6 text-black"/>}
                       </div>
                    </div>

                    <p className="text-zinc-500 text-lg leading-relaxed font-medium pb-8 border-b border-zinc-100">
                      {tabContent[activeTab].desc}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                      {tabContent[activeTab].specs.map((spec: any, i: number) => (
                        <div key={i} className="flex flex-col gap-1.5">
                          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{spec.label}</p>
                          <p className="text-sm font-bold text-black">{spec.val}</p>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6">
                      <Link href="/contact" className="inline-block">
                        <button className={glossyButtonStyle}>
                          <span>Configurer ce projet</span>
                          <ArrowRight className="size-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </Link>
                    </div>
                 </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- ARSENAL TECH (DARK MODE BENTO) --- */}
      <section className="relative py-32 bg-[#050505] text-white overflow-hidden">
        {/* Glow */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-zinc-800 rounded-full blur-[150px] opacity-20 pointer-events-none -translate-y-1/2 translate-x-1/3" />
        
        <div className="container relative z-10 mx-auto px-4 max-w-6xl">
           <ScrollReveal>
             <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-8">
               <div className="max-w-xl">
                 <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 backdrop-blur-md">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-300 uppercase">Architecture 2026</span>
                 </div>
                 <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6 leading-tight">Notre Stack Technique.</h2>
                 <p className="text-zinc-400 font-medium text-lg leading-relaxed">Le socle de notre excellence. Nous utilisons les mêmes outils que les géants de la tech pour garantir performance, sécurité et maintenabilité.</p>
               </div>
             </div>
           </ScrollReveal>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              
              {/* FRONTEND */}
              <ScrollReveal>
                <div className="group h-full p-8 rounded-[2rem] bg-zinc-900/40 border border-white/10 hover:border-white/20 hover:bg-zinc-800/60 transition-all duration-500">
                  <h3 className="text-xs font-bold mb-8 flex items-center gap-3 text-white uppercase tracking-[0.15em]"><Layout className="size-4 text-zinc-400"/> Interface</h3>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4"><Globe className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">Next.js 15</span></div>
                    <div className="flex items-center gap-4"><Code2 className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">React 19</span></div>
                    <div className="flex items-center gap-4"><Palette className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">Tailwind CSS</span></div>
                    <div className="flex items-center gap-4"><Smartphone className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">TypeScript Strict</span></div>
                  </div>
                </div>
              </ScrollReveal>

              {/* BACKEND */}
              <ScrollReveal>
                <div className="group h-full p-8 rounded-[2rem] bg-zinc-900/40 border border-white/10 hover:border-white/20 hover:bg-zinc-800/60 transition-all duration-500">
                  <h3 className="text-xs font-bold mb-8 flex items-center gap-3 text-white uppercase tracking-[0.15em]"><Database className="size-4 text-zinc-400"/> API & Data</h3>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4"><Terminal className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">Python / FastAPI</span></div>
                    <div className="flex items-center gap-4"><Database className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">PostgreSQL 15</span></div>
                    <div className="flex items-center gap-4"><ShieldCheck className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">JWT / NextAuth</span></div>
                    <div className="flex items-center gap-4"><Server className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">SQLAlchemy ORM</span></div>
                  </div>
                </div>
              </ScrollReveal>

              {/* DATA / ETL */}
              <ScrollReveal>
                <div className="group h-full p-8 rounded-[2rem] bg-zinc-900/40 border border-white/10 hover:border-white/20 hover:bg-zinc-800/60 transition-all duration-500">
                  <h3 className="text-xs font-bold mb-8 flex items-center gap-3 text-white uppercase tracking-[0.15em]"><Workflow className="size-4 text-zinc-400"/> Intelligence</h3>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4"><Workflow className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">ETL Pipelines</span></div>
                    <div className="flex items-center gap-4"><Cpu className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">Pandas / NumPy</span></div>
                    <div className="flex items-center gap-4"><BrainCircuit className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">LLM & OpenAI</span></div>
                    <div className="flex items-center gap-4"><LineChart className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">Recharts Analyst</span></div>
                  </div>
                </div>
              </ScrollReveal>

              {/* INFRA */}
              <ScrollReveal>
                <div className="group h-full p-8 rounded-[2rem] bg-zinc-900/40 border border-white/10 hover:border-white/20 hover:bg-zinc-800/60 transition-all duration-500">
                  <h3 className="text-xs font-bold mb-8 flex items-center gap-3 text-white uppercase tracking-[0.15em]"><Layers className="size-4 text-zinc-400"/> Devops</h3>
                  <div className="space-y-5">
                    <div className="flex items-center gap-4"><Layers className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">Docker Compose</span></div>
                    <div className="flex items-center gap-4"><Zap className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">Vercel / Nginx</span></div>
                    <div className="flex items-center gap-4"><LineChart className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">CI/CD Git</span></div>
                    <div className="flex items-center gap-4"><Search className="size-5 text-white/70 group-hover:text-white transition-colors" /><span className="text-sm font-bold text-zinc-300">Google Console</span></div>
                  </div>
                </div>
              </ScrollReveal>

           </div>
        </div>
      </section>

      {/* --- FAQ --- */}
      <section className="py-24 bg-white text-black">
        <div className="container mx-auto px-4 max-w-2xl">
          <ScrollReveal>
            <h2 className="text-3xl font-bold tracking-tight mb-12 text-center">Questions fréquentes</h2>
            <div className="flex flex-col gap-2">
              <FaqItem 
                question="Pourquoi choisir Vizion ?" 
                answer="Parce que vous parlez aux créateurs, pas à des commerciaux. Moins de frais de structure, plus de qualité technique." 
              />
              <FaqItem 
                question="Suis-je propriétaire de mon site ?" 
                answer="À 100%. Une fois le paiement final effectué, vous êtes propriétaire du code source, du nom de domaine et des contenus." 
              />
              <FaqItem 
                question="Quels sont les délais de livraison ?" 
                answer="Comptez 3 à 5 semaines pour un site vitrine, et 6 à 10 semaines pour une application complexe." 
              />
              <FaqItem 
                question="Proposez-vous un paiement en plusieurs fois ?" 
                answer="Oui, le paiement est généralement échelonné en 3 fois (Acompte, Maquettes, Livraison) pour lisser l'investissement." 
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* --- CTA SIMPLE --- */}
      <section className="py-32 bg-white text-center px-4 border-t border-zinc-100">
        <ScrollReveal>
          <div className="flex flex-col items-center">
            <h2 className="text-4xl font-bold tracking-tight mb-8 text-black">Prêt à démarrer ?</h2>
            <Link href="/contact">
              <button className={glossyButtonStyle}>
                <span>Demander un devis</span>
                <ArrowRight className="size-3 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <Footer />
    </main>
  )
}