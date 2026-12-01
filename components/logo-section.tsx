"use client"

import React from "react"

export function LogoSection() {
  // Liste des logos (SVG)
  const logos = [
    // VERCEL
    <svg key="vercel" viewBox="0 0 116 100" fill="currentColor" className="h-8 w-auto" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" clipRule="evenodd" d="M57.5 0L115 100H0L57.5 0Z" /></svg>,
    // STRIPE
    <svg key="stripe" viewBox="0 0 62 25" fill="currentColor" className="h-8 w-auto" xmlns="http://www.w3.org/2000/svg"><path d="M5.5 10.4C5.5 8.7 6.9 7.8 9.3 7.8C10.9 7.8 12.3 8.3 13.5 8.9L13.5 4.6C12.3 4 11 3.8 9.2 3.8C4.1 3.8 1.1 6.6 1.1 10.5C1.1 16.5 9 15.6 9 18.7C9 20.3 7.5 21.3 5.3 21.3C3.5 21.3 1.9 20.8 0.6 20.1L0.6 24.6C2 25.1 3.8 25.4 5.3 25.4C10.7 25.4 13.5 22.8 13.5 18.7C13.5 12.7 5.5 13.5 5.5 10.4ZM27 25H31.4V13.8C31.4 11.4 32.7 10.2 35.1 10.2C35.8 10.2 36.3 10.3 36.8 10.4V6C36.3 5.9 35.7 5.8 35 5.8C32.9 5.8 31.6 6.7 30.9 8.2L30.9 6.2H27V25ZM20.4 4.1V8.6H24.3V12.3H20.4V20.2C20.4 21.4 21 21.8 22.2 21.8C22.7 21.8 23.3 21.7 23.7 21.5V24.9C23 25.2 21.9 25.4 20.8 25.4C17.3 25.4 16 23.9 16 20.5V12.3H13.6V8.6H16V4.1H20.4ZM45.8 5.8C42.8 5.8 40.8 7.2 39.8 9.5L39.8 6.2H35.8V31.6H40.2V21.1C41 21.5 41.9 21.7 42.9 21.7C47.2 21.7 49.8 18.2 49.8 13.8C49.8 9.2 47.1 5.8 45.8 5.8ZM44.7 18.1C42.4 18.1 40.5 16.5 40.5 13.8C40.5 11.1 42.3 9.4 44.7 9.4C47.1 9.4 48.9 11.1 48.9 13.8C48.9 16.5 47.1 18.1 44.7 18.1ZM56.3 21.9C58.8 21.9 60.3 20.8 61.2 19.5L61.2 17.6C60.3 19.8 58.1 21.6 55 21.6C51.5 21.6 49.2 19 49.2 15.6C49.2 12.1 51.6 9.4 55.2 9.4C58.4 9.4 60.5 11.1 61.3 13.3L61.3 11.3C60.4 10.2 59 9.5 56.6 9.5C51.8 9.5 48.9 13.2 48.9 18C48.9 22.7 52 25.5 56.3 25.5C58.5 25.5 60.1 24.9 61.3 24V20.5H56.3V21.9Z" /></svg>,
    // AIRBNB
    <svg key="airbnb" viewBox="0 0 32 32" fill="currentColor" className="h-9 w-auto" xmlns="http://www.w3.org/2000/svg"><path d="M16 1c-5.4 0-9.8 4.4-9.8 9.8 0 5.4 4.4 9.8 9.8 9.8s9.8-4.4 9.8-9.8c0-5.4-4.4-9.8-9.8-9.8zm0 17.6c-4.3 0-7.8-3.5-7.8-7.8s3.5-7.8 7.8-7.8 7.8 3.5 7.8 7.8-3.5 7.8-7.8 7.8zM16 4.9c-2.7 0-4.9 2.2-4.9 4.9s2.2 4.9 4.9 4.9 4.9-2.2 4.9-4.9-2.2-4.9-4.9-4.9z"/><path d="M29.7 28.3c-.9-2.2-2.3-4.2-4.1-5.9-1.8-1.7-4-3-6.4-3.8l-1.3-.4c-.6-.2-1.3.1-1.5.7-.2.6.1 1.3.7 1.5l1.3.4c2 .7 3.8 1.8 5.3 3.3 1.5 1.5 2.7 3.2 3.4 5.1.8 2 1.2 4.1 1.2 6.3 0 .6.4 1.1 1 1.1-.6 0 1.1-.4 1.1-1 .1-2.5-.3-4.9-1.3-7.3zM2.3 28.3C3.2 26.1 4.6 24.1 6.4 22.4c1.8-1.7 4-3 6.4-3.8l1.3-.4c.6-.2 1.3.1 1.5.7.2.6-.1 1.3-.7 1.5l-1.3.4c-2 .7-3.8 1.8-5.3 3.3-1.5 1.5-2.7 3.2-3.4 5.1-.8 2-1.2 4.1-1.2 6.3 0 .6-.4 1.1-1 1.1-.6 0-1.1-.4-1.1-1-.1-2.5.3-4.9 1.3-7.3z"/></svg>,
    // LINEAR
    <div key="linear" className="flex items-center gap-2"><svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM12 4V12H20C19.995 7.5855 16.4145 4.00497 12 4ZM4 12C4.00497 16.4145 7.5855 19.995 12 20V12H4Z" /></svg><span className="font-semibold text-lg">Linear</span></div>,
  ]

  return (
    <section className="w-full border-t border-black/5 bg-white py-16 overflow-hidden">
      <div className="container mx-auto px-4 text-center mb-10">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-black/40">
          Ils construisent le futur avec nous
        </p>
      </div>

      {/* Container du Slider Infini */}
      <div className="relative flex w-full overflow-hidden">
        {/* Masques pour fondre les bords (Effet Premium) */}
        <div className="absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent"></div>
        <div className="absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent"></div>

        {/* Bande déroulante 1 */}
        <div className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-12 sm:gap-24 opacity-40 grayscale">
          {logos.map((logo, i) => (
            <div key={i} className="flex items-center justify-center hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer">
              {logo}
            </div>
          ))}
        </div>
        
        {/* Bande déroulante 2 (Dupliquée pour la boucle) */}
        <div className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-12 sm:gap-24 opacity-40 grayscale" aria-hidden="true">
          {logos.map((logo, i) => (
            <div key={i} className="flex items-center justify-center hover:grayscale-0 hover:opacity-100 transition-all duration-300 cursor-pointer">
              {logo}
            </div>
          ))}
        </div>
      </div>

      {/* Style CSS pour l'animation */}
      <style jsx>{`
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-100%); }
        }
      `}</style>
    </section>
  )
}