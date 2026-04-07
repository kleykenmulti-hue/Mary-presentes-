import Image from "next/image"
import { ArrowRight } from "lucide-react"

const WHATSAPP_URL =
  "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Estava%20dando%20uma%20olhada%20na%20p%C3%A1gina%20e%20queria%20tirar%20uma%20d%C3%BAvida%20r%C3%A1pida%20com%20voc%C3%AAs."

const categories = [
  {
    id: 1,
    title: "Perfumes",
    subtitle: "Nacionais & Importados",
    description:
      "Mais de 500 fragrâncias cuidadosamente selecionadas das melhores maisons do mundo.",
    count: "500+ opções",
    image: "/images/product-noir.jpg",
    href: WHATSAPP_URL,
  },
  {
    id: 2,
    title: "Kits & Combos",
    subtitle: "Conjuntos Exclusivos",
    description:
      "Combinações premium pensadas para presentear com sofisticação e impacto.",
    count: "30+ kits",
    image: "/images/kit-premium.jpg",
    href: WHATSAPP_URL,
  },
  {
    id: 3,
    title: "Presentes",
    subtitle: "Para Datas Especiais",
    description:
      "Embalagens exclusivas com personalização. O presente que ninguém esquece.",
    count: "Embalagem grátis",
    image: "/images/kit-especial.jpg",
    href: WHATSAPP_URL,
  },
]

export function CategoriesSection() {
  return (
    <section
      id="categorias"
      className="bg-background py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-[10px] tracking-[0.35em] uppercase">
              Explore a Coleção
            </span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-light text-foreground text-balance">
            Encontre o Presente{" "}
            <em className="not-italic text-gold-dark">Perfeito</em>
          </h2>
          <p className="text-muted-foreground text-sm leading-relaxed mt-4 max-w-lg mx-auto">
            Navegue por nossas categorias e descubra a fragrância ou o presente
            que vai marcar este momento.
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={cat.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden bg-secondary aspect-[3/4] flex flex-col justify-end"
            >
              {/* Background image */}
              <Image
                src={cat.image}
                alt={`Categoria ${cat.title} — Lumière Parfum`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Count chip */}
              <div className="absolute top-4 right-4 bg-gold text-dark-bg text-[9px] tracking-[0.2em] uppercase font-semibold px-2.5 py-1">
                {cat.count}
              </div>

              {/* Text */}
              <div className="relative p-6">
                <p className="text-gold text-[10px] tracking-[0.3em] uppercase mb-1">
                  {cat.subtitle}
                </p>
                <h3 className="font-serif text-2xl font-light text-white mb-2">
                  {cat.title}
                </h3>
                <p className="text-white/60 text-xs leading-relaxed mb-4 line-clamp-2">
                  {cat.description}
                </p>
                <div className="flex items-center gap-2 text-gold text-[10px] tracking-[0.2em] uppercase font-medium group-hover:gap-3 transition-all">
                  Ver Opções
                  <ArrowRight size={12} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
