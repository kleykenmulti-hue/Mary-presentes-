'use client'

import { useState } from "react"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    id: 1,
    question: "Como faço para escolher a fragrância certa para mim?",
    answer:
      "Oferecemos consultoria personalizada via WhatsApp! Descreva seus gostos, ocasiões de uso e notas que você gosta. Nossas consultoras te ajudam a encontrar a fragrância perfeita. Você também pode solicitar amostras grátis antes de fazer a compra final.",
  },
  {
    id: 2,
    question: "Todos os produtos são originais?",
    answer:
      "Sim, 100% dos nossos produtos são originais com garantia de autenticidade. Todos vêm com nota fiscal e selos de segurança intactos. Compramos diretamente de distribuidores autorizados das principais maisons de perfumaria do mundo.",
  },
  {
    id: 4,
    question: "Como funciona a política de trocas?",
    answer:
      "Você tem 7 dias após receber o pedido para solicitar trocas sem questionar. Se o produto não atender suas expectativas ou veio com defeito, basta entrar em contato conosco via WhatsApp que resolvemos rapidamente.",
  },  {
    id: 6,
    question: "Posso montar um kit personalizado?",
    answer:
      "Claro! Você pode montar kits personalizados com os perfumes que preferir. Entre em contato via WhatsApp com a consultora e especifique quais fragrâncias deseja. Nós cuidamos de tudo: seleção, embalagem premium e entrega.",
  },
]

export function FAQSection() {
  const [openId, setOpenId] = useState<number | null>(null)

  const toggle = (id: number) => {
    setOpenId(openId === id ? null : id)
  }

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="max-w-2xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-[10px] tracking-[0.35em] uppercase">
              Dúvidas Frequentes
            </span>
            <div className="h-px w-8 bg-gold" />
          </div>
          <h2 className="font-serif text-4xl lg:text-5xl font-light text-gray-900 text-balance">
            Perguntas{" "}
            <em className="not-italic text-gold italic">Comuns</em>
          </h2>
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div
              key={faq.id}
              className="border border-gray-100 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggle(faq.id)}
                className="w-full flex items-center justify-between px-6 py-4 hover:bg-secondary transition-colors group"
              >
                <h3 className="font-semibold text-gray-900 text-sm text-left group-hover:text-gold transition-colors font-sans uppercase tracking-widest">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0 ml-4">
                  {openId === faq.id ? (
                    <Minus
                      size={18}
                      className="text-gold"
                    />
                  ) : (
                    <Plus
                      size={18}
                      className="text-muted-foreground group-hover:text-gold transition-colors"
                    />
                  )}
                </div>
              </button>

              {openId === faq.id && (
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
                  <p className="text-gray-600 text-sm leading-relaxed font-light">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 text-center p-8 border border-gold/20 bg-gray-50/50 shadow-sm">
          <p className="text-gray-900 font-semibold mb-2">
            Não encontrou sua resposta?
          </p>
          <p className="text-gray-500 text-sm mb-4 font-light">
            Chame nossa consultora via WhatsApp que ela responde em minutos.
          </p>
          <a
            href="https://wa.me/5511999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gold text-xs tracking-[0.2em] uppercase font-semibold hover:gap-3 transition-all"
          >
            Falar com a Consultora
            <span>→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
