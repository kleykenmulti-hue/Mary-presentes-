import Image from "next/image"
import { MessageCircle, Star } from "lucide-react"
import { HeroCarousel } from "./hero-carousel"

const WHATSAPP_URL =
  "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Estava%20dando%20uma%20olhada%20na%20p%C3%A1gina%20e%20queria%20tirar%20uma%20d%C3%BAvida%20r%C3%A1pida%20com%20voc%C3%AAs."

export function HeroSection() {
  return (
    <section className="relative bg-dark-bg overflow-hidden">
      {/* Subtle warm glow backdrop */}
      <div
        className="absolute top-0 right-0 w-[60vw] h-[60vh] opacity-10 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at top right, #C9A84C 0%, transparent 65%)",
        }}
      />
      <div
        className="absolute bottom-0 left-0 w-[40vw] h-[40vh] opacity-5 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, #C9A84C 0%, transparent 70%)",
        }}
      />

      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#C9A84C 1px, transparent 1px), linear-gradient(90deg, #C9A84C 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 pt-24 lg:pt-32 pb-0">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left: Copy */}
          <div className="pb-12 lg:pb-32">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 border border-gold/30 px-4 py-1.5 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span className="text-gold text-[10px] tracking-[0.35em] uppercase">
                Perfumaria Premium · Desde 2012
              </span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-none text-balance mb-6">
              A Arte do
              <br />
              <em className="not-italic gold-shimmer">Perfume</em>
              <br />
              Perfeito
            </h1>

            <p className="text-white/50 text-base leading-relaxed mb-10 max-w-md">
              Fragrâncias exclusivas, nacionais e importadas, que contam
              histórias únicas. Presentes sofisticados que marcam momentos
              inesquecíveis.
            </p>


            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <a
                href="#produtos"
                className="bg-gold text-dark-bg px-8 py-3.5 text-xs tracking-[0.25em] uppercase font-semibold hover:bg-gold-light transition-colors"
              >
                Ver Coleção
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-gold/40 text-gold px-8 py-3.5 text-xs tracking-[0.25em] uppercase font-semibold hover:border-gold hover:bg-gold/10 transition-all"
              >
                <MessageCircle size={15} />
                Falar no WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Hero carousel */}
          <div className="relative flex justify-center lg:justify-end items-end pb-0 overflow-hidden">
            <div className="relative w-64 sm:w-80 lg:w-[440px] h-80 sm:h-96 lg:h-[560px] border border-gold/10 shadow-2xl overflow-hidden">
              <HeroCarousel />
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="relative border-t border-gold/15 mt-0">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-serif text-3xl lg:text-4xl font-light text-gold">
                500+
              </p>
              <p className="text-white/35 text-[10px] tracking-[0.25em] uppercase mt-1.5">
                Fragrâncias
              </p>
            </div>
            <div className="border-x border-gold/15">
              <p className="font-serif text-3xl lg:text-4xl font-light text-gold">
                + 10
              </p>
              <p className="text-white/35 text-[10px] tracking-[0.25em] uppercase mt-1.5">
                Anos de Experiência
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl lg:text-4xl font-light text-gold">
                + 2.000
              </p>
              <p className="text-white/35 text-[10px] tracking-[0.25em] uppercase mt-1.5">
                Vendas
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
