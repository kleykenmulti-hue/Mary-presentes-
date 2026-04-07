import { MessageCircle } from "lucide-react"
import { StaggerTestimonials } from "./ui/stagger-testimonials"
import { LocationSection } from "./location-section"

const WHATSAPP_URL =
  "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Estava%20dando%20uma%20olhada%20na%20p%C3%A1gina%20e%20queria%20tirar%20uma%20d%C3%BAvida%20r%C3%A1pida%20com%20voc%C3%AAs."

export function TestimonialSection() {
  return (
    <section className="bg-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-[10px] tracking-[0.35em] uppercase font-semibold">
              Histórias de Clientes
            </span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-light text-gray-900 text-balance leading-tight">
            O que Nossos Clientes{" "}
            <em className="not-italic text-gold italic">Dizem</em>
          </h2>
        </div>

        {/* Staggered Testimonials Component */}
        <div className="relative -mx-6 sm:mx-0">
          <StaggerTestimonials />
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center relative z-20">
          <p className="text-gray-500 text-sm mb-6 max-w-md mx-auto">
            Pronto para ter sua própria história com a Mary Costa Presentes?
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-gold text-white text-[10px] tracking-[0.2em] uppercase font-bold px-10 py-5 hover:bg-gold-dark transition-all duration-300 shadow-xl shadow-gold/20"
          >
            <MessageCircle size={16} />
            Quero Minha Fragrância
          </a>

          {/* Localização Compacta */}
          <div className="mt-8">
            <LocationSection />
          </div>
        </div>
      </div>
    </section>
  )
}
