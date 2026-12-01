import { ArrowUpRight, Cpu, LineChart, Search, Layers, LayoutTemplate, Globe, Database, Terminal, Server } from "lucide-react"
import { Footer } from "@/components/footer"

// --- COMPOSANT RÉUTILISABLE (Pour afficher chaque projet) ---
function ProjectCase({ 
  title, category, url, description, metrics, features, imageSrc, isDark 
}: any) {

  const glossyBlack = "group inline-flex w-fit items-center justify-center gap-2 h-14 px-8 rounded-full font-bold text-sm uppercase tracking-wider bg-black text-white border border-zinc-800/50 shadow-[inset_0_4px_8px_rgba(255,255,255,0.25),_inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[inset_0_5px_12px_rgba(255,255,255,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
  const glossyWhite = "group inline-flex w-fit items-center justify-center gap-2 h-14 px-8 rounded-full font-bold text-sm uppercase tracking-wider bg-white text-black border border-white/30 shadow-[inset_0_4px_8px_rgba(0,0,0,0.05),_inset_0_1px_1px_rgba(255,255,255,0.6)] hover:shadow-[inset_0_5px_12px_rgba(0,0,0,0.1)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"

  return (
    <div className={`group/project relative w-full rounded-[2.5rem] md:rounded-[3rem] p-6 md:p-12 lg:p-16 mb-24 md:mb-32 transition-all duration-700 hover:shadow-2xl ${isDark ? 'bg-[#0a0a0a] text-white border-white/10 hover:border-white/20 hover:shadow-white/5' : 'bg-white text-black border-black/5 hover:border-black/10 hover:shadow-black/5'} border`}>
      
      {/* Background Glow */}
      <div className={`absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[100px] pointer-events-none z-0 transition-opacity duration-700 opacity-20 ${isDark ? 'bg-zinc-800' : 'bg-zinc-100 group-hover/project:opacity-50'}`} />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 relative z-10">
        
        {/* INFOS DU PROJET (Gauche) */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          <div className={`mb-8 inline-flex items-center gap-2 rounded-full border px-4 py-1.5 w-fit ${isDark ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'}`}>
            <span className={`text-[10px] font-bold tracking-[0.2em] uppercase ${isDark ? 'text-zinc-300' : 'text-zinc-600'}`}>
              {category}
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter mb-6">{title}</h2>
          <p className={`text-lg mb-10 leading-relaxed font-medium ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {description}
          </p>

          {/* Features clés */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
            {features.map((feat: any, i: number) => (
              <div key={i} className="flex flex-col gap-2">
                <div className={`size-10 rounded-xl flex items-center justify-center mb-2 ${isDark ? 'bg-white/10 text-white' : 'bg-zinc-100 text-black'}`}>
                  <feat.icon className="size-5" />
                </div>
                <h4 className="font-bold text-sm">{feat.title}</h4>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-500' : 'text-zinc-500'}`}>{feat.desc}</p>
              </div>
            ))}
          </div>

          <a 
            href={url} 
            target="_blank" 
            rel="noopener noreferrer"
            className={isDark ? glossyWhite : glossyBlack}
          >
            Visiter le site
            <ArrowUpRight className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        {/* VISUEL / VIDEO (Droite) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className={`w-full aspect-[4/3] rounded-[2rem] overflow-hidden relative shadow-2xl group-hover/project:-translate-y-2 transition-transform duration-700 ease-out ${isDark ? 'bg-zinc-900 border border-white/10 shadow-black' : 'bg-zinc-100 border border-black/5 shadow-black/10'}`}>
            <div className="absolute inset-0 flex items-center justify-center z-0">
               <span className="font-medium opacity-50">Vidéo / Visuel {title}</span>
            </div>
            {/* Image de fond au lieu de vidéo */}
            <img src={imageSrc} alt={`Aperçu ${title}`} className="absolute inset-0 h-full w-full object-cover z-10" />
            <div className={`absolute inset-0 pointer-events-none rounded-[2rem] border transition-colors duration-700 ${isDark ? 'border-white/10 group-hover/project:border-white/20' : 'border-black/5 group-hover/project:border-black/10'} z-20`} />
          </div>

          {/* Metrics / Résultats */}
          <div className="grid grid-cols-3 gap-4">
             {metrics.map((metric: any, i: number) => (
                <div key={i} className={`p-6 rounded-[1.5rem] flex flex-col justify-center items-center text-center transition-colors duration-500 ${isDark ? 'bg-zinc-900/40 border border-white/5 hover:bg-zinc-900/80' : 'bg-zinc-50 border border-black/5 hover:bg-zinc-100'}`}>
                   <p className="text-2xl md:text-3xl font-bold tracking-tighter mb-2">{metric.value}</p>
                   <p className={`text-[10px] md:text-xs font-bold tracking-wider uppercase ${isDark ? 'text-zinc-500' : 'text-zinc-400'}`}>{metric.label}</p>
                </div>
             ))}
          </div>
        </div>

      </div>
    </div>
  )
}

// --- LA PAGE PRINCIPALE ---
export default function ProjetsPage() {
  return (
    <main className="bg-white min-h-screen">
      
      {/* HEADER DE LA PAGE */}
      <section className="pt-40 pb-20 px-4 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-black">
          L'ingénierie <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-500 to-orange-400">
            en action.
          </span>
        </h1>
        <p className="text-xl text-zinc-500 max-w-2xl mx-auto font-medium">
          Découvrez comment nous avons allié design premium, back-end complexe et psychologie pour créer ces actifs digitaux.
        </p>
      </section>

      {/* LISTE DES PROJETS */}
      <section className="container mx-auto px-4 max-w-7xl pb-24">
        
        <ProjectCase 
          title="Akuaba"
          category="Web App & Multilingue"
          url="https://akuaba.vercel.app"
          imageSrc="/videos/akuaba.webp"
          isDark={true}
          description="Akuaba est la plateforme digitale d'une association basée en Allemagne, œuvrant pour le développement en Afrique de l'Ouest. Nous avons conçu un front-end avancé avec un système complet de changement de langue, l'intégration de trois méthodes de dons (PayPal, Stripe et IBAN sur demande) et une fonctionnalité d'emailing noreply pour les prises de contact."
          features={[
            { icon: Globe, title: "Front-end Multilingue", desc: "Changement de langue dynamique, animations fluides et design responsive premium." },
            { icon: Layers, title: "Dons Intégrés", desc: "PayPal, Stripe et IBAN — trois passerelles de paiement pour maximiser l'accessibilité des dons." }
          ]}
          metrics={[
            { value: "2", label: "Langues" },
            { value: "3", label: "Méthodes de don" },
            { value: "100%", label: "Score Perf." }
          ]}
        />

        <ProjectCase 
          title="HealthAI Coach"
          category="Data Engineering & Full-Stack"
          url="#"
          imageSrc="/healthai.png"
          isDark={false}
          description="HealthAI Coach est une plateforme de santé connectée construite sur une architecture complète : pipeline ETL Python/Pandas pour l'ingestion et le nettoyage de 5 datasets, une API REST FastAPI exposant 29 endpoints sécurisés (JWT), une base PostgreSQL 15 en 3NF et un dashboard React 18 analytique — le tout conteneurisé et orchestré via Docker Compose."
          features={[
            { icon: Database, title: "Pipeline ETL & Data", desc: "5 pipelines de nettoyage automatisés avec métriques JSON. PostgreSQL 15, 7 tables, 24 contraintes CHECK, 17 index." },
            { icon: Terminal, title: "Architecture Docker", desc: "4 services orchestrés (API, DB, ETL, Frontend). Healthcheck, migrations auto, démarrage en < 10 min." },
            { icon: Server, title: "API REST FastAPI", desc: "29 endpoints, auth JWT, rate limiting, documentation OpenAPI/Swagger auto-générée." },
            { icon: LayoutTemplate, title: "Dashboard React", desc: "7 pages analytiques (nutrition, fitness, export CSV). TypeScript strict, Recharts, conformité RGAA AA." }
          ]}
          metrics={[
            { value: "29", label: "Endpoints API" },
            { value: "45/45", label: "Tests Passants" },
            { value: "84%", label: "Couverture" }
          ]}
        />

        <ProjectCase 
          title="Avisgood"
          category="Plateforme de Confiance & SEO"
          url="https://avisgood.com/"
          imageSrc="/videos/avisgood.webp"
          isDark={false}
          description="La confiance ne s'achète pas, elle se design. Pour Avisgood, l'enjeu était double : concevoir une interface qui respire la fiabilité (Psychologie) et créer une architecture technique pensée à 100% pour dominer les résultats de recherche locaux (SEO)."
          features={[
            { icon: Search, title: "SEO Technique", desc: "Structure sémantique et micro-données pour truster la 1ère place Google." },
            { icon: LineChart, title: "Biais Cognitifs", desc: "Utilisation de la preuve sociale pour maximiser le taux de conversion." }
          ]}
          metrics={[
            { value: "Page 1", label: "Position Google" },
            { value: "+45%", label: "Taux de clic" },
            { value: "100/100", label: "Score Perf." }
          ]}
        />

        <ProjectCase 
          title="Tom Gaillard"
          category="Personal Branding Premium"
          url="https://tomgaillard.fr/"
          imageSrc="/videos/tomgaillard.webp"
          isDark={true}
          description="Vendre une expertise demande une identité forte. Nous avons conçu ce portfolio avec un front-end créatif et des animations fluides à 60fps pour refléter un positionnement haut de gamme immédiat."
          features={[
            { icon: LayoutTemplate, title: "Front-end Créatif", desc: "Animations au scroll, transitions fluides et typographie soignée." },
            { icon: Cpu, title: "Performance", desc: "Temps de chargement instantané malgré la richesse visuelle." }
          ]}
          metrics={[
            { value: "0.05s", label: "First Contentful Paint" },
            { value: "100%", label: "Accessibilité" },
            { value: "A+", label: "Grade Performance" }
          ]}
        />

      </section>

      <Footer />
    </main>
  )
}