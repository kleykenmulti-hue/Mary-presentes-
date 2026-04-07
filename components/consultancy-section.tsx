import { MessageCircle } from "lucide-react"

const WHATSAPP_URL = "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Estava%20dando%20uma%20olhada%20na%20p%C3%A1gina%20e%20queria%20tirar%20uma%20d%C3%BAvida%20r%C3%A1pida%20com%20voc%C3%AAs."

export function ConsultancySection() {
    return (
        <section className="bg-white py-20">
            <div className="max-w-4xl mx-auto px-6">
                <div className="border-2 border-gold p-10 md:p-16 text-center bg-gray-50/50 shadow-sm">
                    <h2 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4 font-light">
                        Encontre a fragrância perfeita para você
                    </h2>
                    <p className="text-gray-500 text-lg mb-10 font-light">
                        Nossa equipe ajuda você a escolher o perfume ideal.
                    </p>
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-gray-900 text-white text-sm md:text-base tracking-[0.2em] uppercase font-bold px-10 py-5 hover:bg-gold transition-all duration-300 shadow-lg hover:shadow-gold/20"
                    >
                        <MessageCircle size={20} />
                        Consultoria Gratuita no WhatsApp
                    </a>
                </div>
            </div>
        </section>
    )
}
