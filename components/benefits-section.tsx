import { Gift, Shield, HeadphonesIcon, Sparkles, RefreshCcw } from "lucide-react"

const benefits = [
  {
    icon: Gift,
    title: "Embalagem Premium",
    description: "Todo pedido chega em embalagem luxuosa sem custo adicional.",
  },
  {
    icon: HeadphonesIcon,
    title: "Atendimento Personalizado",
    description: "Consultora exclusiva via WhatsApp para te ajudar a escolher.",
  },
  {
    icon: RefreshCcw,
    title: "Troca Garantida",
    description: "7 dias para troca caso o produto não atenda sua expectativa.",
  },
  {
    icon: Shield,
    title: "100% Original",
    description: "Todos os produtos são originais com nota fiscal garantida.",
  },
  {
    icon: Sparkles,
    title: "Experiência Exclusiva",
    description: "Amostras grátis em todo pedido acima de R$ 200.",
  },
]

export function BenefitsSection() {
  return (
    <section className="bg-white py-16 lg:py-20 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-3">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-[10px] tracking-[0.35em] uppercase">
              Nossos Diferenciais
            </span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="font-serif text-3xl lg:text-4xl font-light text-gray-900">
            Por que Escolher a{" "}
            <em className="not-italic text-gold">Mary Costa Presentes</em>?
          </h2>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {benefits.map((benefit, i) => {
            const Icon = (benefit as any).icon
            return (
              <div
                key={i}
                className="flex flex-col items-center text-center gap-3 group"
              >
                {Icon && (
                  <div className="w-12 h-12 border border-gold/30 flex items-center justify-center group-hover:bg-gold group-hover:border-gold transition-all duration-300">
                    <Icon
                      size={20}
                      className="text-gold group-hover:text-dark-bg transition-colors duration-300"
                    />
                  </div>
                )}
                <div>
                  <h3 className="text-gray-900 text-xs font-semibold tracking-wide mb-1">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-500 text-[11px] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
