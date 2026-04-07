import Image from "next/image"
import { MessageCircle, Sparkles } from "lucide-react"

const WHATSAPP_URL =
  "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Estava%20dando%20uma%20olhada%20na%20p%C3%A1gina%20e%20queria%20tirar%20uma%20d%C3%BAvida%20r%C3%A1pida%20com%20voc%C3%AAs."

const products = [
  {
    id: 1,
    name: "Noir Absolu",
    category: "Eau de Parfum · 100ml",
    price: "R$ 289",
    tag: "Mais Vendido",
    image: "/images/product-noir.jpg",
    notes: "Sândalo · Âmbar · Cedro",
    badge: "hot",
  },
  {
    id: 2,
    name: "Fleur d'Or",
    category: "Eau de Parfum · 75ml",
    price: "R$ 249",
    tag: "Feminino",
    image: "/images/product-fleur.jpg",
    notes: "Rosa · Jasmim · Almíscar",
    badge: "new",
  },
  {
    id: 3,
    name: "Mystère",
    category: "Eau de Parfum · 75ml",
    price: "R$ 269",
    tag: "Unissex",
    image: "/images/product-mystere.jpg",
    notes: "Oud · Baunilha · Patchouli",
    badge: "exclusive",
  },
  {
    id: 4,
    name: "Velours Blanc",
    category: "Eau de Parfum · 100ml",
    price: "R$ 319",
    tag: "Premium",
    image: "/images/product-velours.jpg",
    notes: "Almíscar · Íris · Cedro Branco",
    badge: "new",
  },
]

const badgeLabels: Record<string, string> = {
  hot: "Mais Vendido",
  new: "Novidade",
  exclusive: "Exclusivo",
}

function getWhatsAppLink(productName: string) {
  return `https://wa.me/5511999999999?text=Olá!%20Tenho%20interesse%20no%20perfume%20${encodeURIComponent(productName)}%20da%20Lumière`
}

export function FeaturedProducts() {
  return (
    <section id="produtos" className="bg-dark-bg">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 pt-20 pb-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-[10px] tracking-[0.35em] uppercase">
                Coleção Destaque
              </span>
            </div>
            <h2 className="font-serif text-4xl lg:text-5xl font-light text-white text-balance">
              Fragrâncias <em className="not-italic text-gold">Escolhidas</em>
            </h2>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="self-start sm:self-auto flex items-center gap-2 text-gold/70 text-xs tracking-[0.2em] uppercase hover:text-gold transition-colors group"
          >
            Ver Todos os Produtos
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </div>
      </div>

      {/* Products grid */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <a
              key={product.id}
              href={getWhatsAppLink(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative bg-dark-card border border-white/5 hover:border-gold/40 transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Badge */}
              {product.badge && (
                <div className="absolute top-3 left-3 z-10 bg-gold text-dark-bg text-[9px] tracking-[0.2em] uppercase font-semibold px-2 py-1">
                  {badgeLabels[product.badge]}
                </div>
              )}

              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-dark-surface">
                <Image
                  src={product.image}
                  alt={`${product.name} — perfume Lumière`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="flex items-center gap-2 bg-gold text-dark-bg text-[10px] tracking-[0.2em] uppercase font-semibold px-4 py-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <MessageCircle size={12} />
                    Consultar Preço
                  </div>
                </div>
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col gap-2 flex-1">
                <div>
                  <p className="text-white/40 text-[10px] tracking-[0.2em] uppercase">
                    {product.tag}
                  </p>
                  <h3 className="font-serif text-white text-xl font-light mt-0.5">
                    {product.name}
                  </h3>
                  <p className="text-white/40 text-[10px] mt-0.5">{product.category}</p>
                </div>

                <div className="flex items-center gap-1.5 mt-1">
                  <Sparkles size={10} className="text-gold/60" />
                  <p className="text-white/40 text-[10px] italic">{product.notes}</p>
                </div>

                <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
                  <span className="text-gold font-poppins text-lg font-medium">
                    {product.price}
                  </span>
                  <span className="text-white/30 text-[10px] tracking-widest uppercase">
                    100ml
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom CTA bar */}
        <div className="mt-8 border border-gold/20 px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-white font-serif text-lg font-light">
              Encontre a fragrância perfeita para você
            </p>
            <p className="text-white/40 text-xs mt-0.5">
              Nossa equipe te ajuda a escolher o perfume ideal
            </p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 bg-gold text-dark-bg text-xs tracking-[0.2em] uppercase font-semibold px-6 py-3 hover:bg-gold-light transition-colors"
          >
            <MessageCircle size={14} />
            Consultoria Gratuita
          </a>
        </div>
      </div>
    </section>
  )
}
