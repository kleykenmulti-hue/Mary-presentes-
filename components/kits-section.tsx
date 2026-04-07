import Image from "next/image"
import { MessageCircle, Check, Gift } from "lucide-react"

const WHATSAPP_URL =
  "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Estava%20dando%20uma%20olhada%20na%20p%C3%A1gina%20e%20queria%20tirar%20uma%20d%C3%BAvida%20r%C3%A1pida%20com%20voc%C3%AAs."

const kits = [
  {
    id: 1,
    name: "Presente que transmite carinho de verdade",
    description: "Mais do que um kit, é uma forma de demonstrar cuidado, atenção e sentimento em cada detalhe. Uma combinação pensada para encantar logo no primeiro olhar.",
    image: "/images/kit-tododia.jpg",
    includes: [
      "Fragrâncias suaves e envolventes",
      "Montagem pensada para cada momento",
      "Um toque delicado que surpreende",
      "Ideal para quem merece algo especial",
    ],
    cta: " Quero montar um presente assim",
    badge: "carinho",
  },
  {
    id: 2,
    name: "Presente com presença e personalidade",
    description: "Para quem valoriza estilo, elegância e impacto. Um kit que transmite confiança e deixa uma impressão marcante.",
    image: "/images/kit-essencial.jpg",
    includes: [
      "Combinação moderna e sofisticada",
      "Sensação de exclusividade",
      "Montagem alinhada ao estilo de quem recebe",
      "Um presente que realmente se destaca",
    ],
    cta: " Montar um kit com esse estilo",
    badge: "presença",
  },
  {
    id: 3,
    name: "Um presente à altura de momentos especiais",
    description: "Quando a ocasião pede algo mais refinado, esse tipo de kit transforma o ato de presentear em uma experiência inesquecível.",
    image: "/images/kit-lily-luxo.jpg",
    includes: [
      "Fragrância marcante e elegante",
      "Sensação de luxo e cuidado",
      "Combinação pensada nos mínimos detalhes",
      "Perfeito para surpreender de verdade",
    ],
    cta: " Quero montar um presente especial",
    badge: "luxo",
  },
]

function getKitWhatsApp(kitName: string) {
  const message = encodeURIComponent(`Oi! Estava vendo o kit "${kitName}" e queria saber como posso montar um personalizado para presente.`)
  return `https://wa.me/556298295803?text=${message}`
}

export function KitsSection() {
  return (
    <section id="kits" className="bg-white py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-[10px] tracking-[0.35em] uppercase font-semibold">
              Combinações Exclusivas
            </span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-light text-gray-900 text-balance leading-tight">
            Kits{" "}
            <em className="not-italic text-gold italic">Especialmente</em>{" "}
            Pensados
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed mt-4 max-w-lg mx-auto font-light">
            Presentes prontos para encantar. Cada kit foi criado para oferecer
            uma experiência sensorial completa e inesquecível.
          </p>
        </div>

        {/* Kits grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {kits.map((kit) => (
            <div
              key={kit.id}
              className="relative flex flex-col border border-gray-100 transition-all duration-700 hover:shadow-2xl bg-white hover:border-gold/30 group premium-card-shine rounded-sm"
            >
              {/* Image Container - Vertical Portrait Layout */}
              <div className="relative aspect-[3.5/5] overflow-hidden bg-gray-50/50 flex items-center justify-center p-4">
                <Image
                  src={kit.image}
                  alt={`${kit.name} — Mary Costa Presentes`}
                  fill
                  className="object-contain p-2 transition-transform duration-1000 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition-colors duration-500" />
              </div>

              {/* Content */}
              <div className="p-7 flex flex-col gap-6 flex-1">
                <div>
                  <h3 className="font-serif text-2xl font-light text-gray-900 leading-tight">
                    {kit.name}
                  </h3>
                  <p className="text-gray-500 text-xs mt-3 leading-relaxed font-light italic">
                    {kit.description}
                  </p>
                </div>

                {/* Includes list */}
                <ul className="flex flex-col gap-3">
                  {kit.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check
                        size={14}
                        className="text-gold mt-0.5 flex-shrink-0"
                      />
                      <span className="text-gray-600 text-[11px] leading-relaxed tracking-wide">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6 border-t border-gray-50">
                  <a
                    href={getKitWhatsApp(kit.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-full py-4 bg-[#1a1a1a] text-white text-[10px] tracking-[0.2em] uppercase font-bold hover:bg-gold hover:text-black transition-all duration-300 shadow-xl"
                  >
                    {kit.cta}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom kit CTA */}
        <div className="mt-16 bg-gray-50 border border-gray-100 px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left rounded-sm">
          <div className="flex items-center gap-5">
            <Gift size={32} className="text-gold flex-shrink-0" />
            <div>
              <p className="text-gray-900 font-serif text-2xl font-light">
                Quer um kit personalizado?
              </p>
              <p className="text-gray-500 text-sm mt-1 font-light italic">
                Montamos o presente dos seus sonhos com os produtos que você
                preferir.
              </p>
            </div>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 bg-gold text-white text-[10px] tracking-[0.2em] uppercase font-bold px-10 py-5 hover:bg-gold-dark transition-all duration-300 shadow-xl shadow-gold/20"
          >
            <MessageCircle size={16} />
            Montar Kit Personalizado
          </a>
        </div>
      </div>
    </section>
  )
}
