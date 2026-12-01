import { ArrowUpRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="relative w-full bg-black text-white pt-16 pb-6 overflow-hidden border-t border-white/10">
      
      <div className="container relative z-10 mx-auto px-4 max-w-6xl">
        
        {/* GRILLE PRINCIPALE (3 Colonnes) */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 mb-16">
          
          {/* COLONNE 1 : MARQUE */}
          <div className="md:col-span-5 flex flex-col items-start">
             <div className="flex items-center gap-2 mb-4">
                <div className="size-6 rounded-full bg-white flex items-center justify-center">
                    <Sparkles className="size-3 text-black" />
                </div>
                <span className="font-bold text-lg tracking-tight text-white">Vizion.</span>
            </div>
            <p className="text-sm text-zinc-500 max-w-sm font-medium leading-relaxed mb-6">
              L'agence digitale qui transforme votre expertise en un actif rentable. Design premium, performance absolue.
            </p>
            <a href="mailto:marvinartic@gmail.com" className="group flex items-center gap-2 text-sm font-bold text-white hover:text-zinc-300 transition-colors">
              marvinartic@gmail.com
              <ArrowUpRight className="size-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </div>

          {/* COLONNE 2 : NAVIGATION */}
          <div className="md:col-span-3 flex flex-col gap-3">
            <h4 className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">Navigation</h4>
            <Link href="/projets" className="text-sm text-zinc-400 hover:text-white transition-colors w-fit">Projets</Link>
            <Link href="/agence" className="text-sm text-zinc-400 hover:text-white transition-colors w-fit">L'Agence</Link>
            <Link href="/services" className="text-sm text-zinc-400 hover:text-white transition-colors w-fit">Services</Link>
            <Link href="/contact" className="text-sm text-zinc-400 hover:text-white transition-colors w-fit">Contact</Link>
          </div>

          {/* COLONNE 3 : NEWSLETTER / CTA */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <h4 className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mb-2">La Newsletter</h4>
            <p className="text-xs text-zinc-500 leading-relaxed mb-3">
              Des stratégies de conversion et du design B2B, une fois par mois. Zéro spam.
            </p>
            <div className="flex w-full max-w-sm">
              <input 
                type="email" 
                placeholder="Votre email..." 
                className="bg-zinc-900 border border-zinc-800 text-white text-sm rounded-l-lg px-4 py-2.5 w-full focus:outline-none focus:border-zinc-600 transition-colors"
              />
              <button className="bg-white text-black px-4 py-2.5 rounded-r-lg text-sm font-bold hover:bg-zinc-200 transition-colors">
                OK
              </button>
            </div>
          </div>

        </div>

        {/* BOTTOM BAR */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-white/10 text-xs text-zinc-600 font-medium">
          <p>© {new Date().getFullYear()} Vizion Agency. Tous droits réservés.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-zinc-400 transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-zinc-400 transition-colors">Confidentialité</a>
          </div>
        </div>

      </div>
    </footer>
  )
}