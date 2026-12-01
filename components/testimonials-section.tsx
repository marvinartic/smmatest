"use client"

import { useState } from "react"
import { Sparkles, Quote } from "lucide-react"

const testimonials = [
  {
    quote: "Leur travail sur notre identité et notre site a divisé notre coût d'acquisition par deux en 3 mois. Ce n'est pas juste du design, c'est un moteur de croissance.",
    author: "Marc D.",
    role: "CEO",
    company: "SaaS B2B",
  },
  {
    quote: "Une compréhension bluffante de nos enjeux business. Le site qu'ils ont livré est devenu notre meilleur commercial, de jour comme de nuit.",
    author: "Sophie L.",
    role: "Dir. Marketing",
    company: "E-commerce",
  },
  {
    quote: "L'équipe a su capturer l'essence de notre cabinet. Depuis la mise en ligne, nous ne recevons que des leads ultra-qualifiés.",
    author: "Julien R.",
    role: "Fondateur",
    company: "Studio Archi",
  }
]

export function TestimonialsSection() {
  const [active, setActive] = useState(0)

  return (
    <section className="relative w-full bg-[#050505] text-white py-20 md:py-28 border-t border-white/5">
      <div className="container mx-auto px-4 max-w-4xl text-center">
        
        {/* HEADER MINI */}
        <div className="mb-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 backdrop-blur-md">
            <Sparkles className="size-3 text-zinc-300" />
            <span className="text-[10px] font-bold tracking-[0.15em] text-zinc-300 uppercase">
              L'impact Vizion
            </span>
          </div>
        </div>

        {/* CITATION (Taille réduite et resserrée) */}
        <div className="relative flex flex-col items-center justify-center">
          <Quote className="absolute -top-6 text-white/5 size-20 rotate-180 z-0 pointer-events-none" />
          
          <div className="min-h-[120px] md:min-h-[100px] flex items-center justify-center">
             <h3 key={active} className="text-xl md:text-3xl font-medium tracking-tight leading-snug text-white/90 relative z-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
              "{testimonials[active].quote}"
            </h3>
          </div>
          
          <div key={`author-${active}`} className="mt-8 flex flex-col items-center animate-in fade-in duration-500 delay-150">
            <p className="text-base font-bold text-white">{testimonials[active].author}</p>
            <p className="text-xs text-zinc-500 font-medium mt-1">{testimonials[active].role} — {testimonials[active].company}</p>
          </div>
        </div>

        {/* CONTROLES */}
        <div className="mt-10 flex justify-center gap-2">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setActive(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                active === index ? "w-6 bg-white" : "w-1.5 bg-white/20 hover:bg-white/40"
              }`}
              aria-label={`Voir le témoignage ${index + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  )
}