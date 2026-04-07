import { MessageCircle, Mail, Phone, MapPin, Instagram, Facebook } from "lucide-react"
import { Logo } from "./logo"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer id="sobre" className="bg-[#0a0a0a] text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <a href="#" className="inline-block group mb-6 transition-transform hover:scale-105 duration-300">
              <Logo size={48} className="!inline-flex" theme="dark" />
            </a>
            <p className="text-gray-400 text-xs leading-relaxed mb-6 max-w-sm font-light">
              A melhor experiência em fragrâncias. Perfumes premium, nacionais e importados, selecionados com cuidado para que você encontre a fragrância perfeita.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/marycostapresenttes?igsh=d2RoMDhhcGNxMmhn"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all"
                aria-label="Facebook"
              >
                <Facebook size={14} />
              </a>
              <a
                href="https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Estava%20dando%20uma%20olhada%20na%20p%C3%A1gina%20e%20queria%20tirar%20uma%20d%C3%BAvida%20r%C3%A1pida%20com%20voc%C3%AAs."
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 border border-gold/20 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-all"
                aria-label="WhatsApp"
              >
                <MessageCircle size={14} />
              </a>
            </div>
          </div>

          {/* Menu */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-[0.2em] uppercase mb-4">
              Menu
            </h4>
            <ul className="space-y-2">
              {["Produtos", "Kits", "Categorias", "Sobre", "Contato"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase()}`}
                      className="text-gray-400 text-[11px] hover:text-white transition-colors font-light"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h4 className="text-white font-semibold text-xs tracking-[0.2em] uppercase mb-4">
              Contato
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MessageCircle size={12} className="text-gold mt-1 flex-shrink-0" />
                <a
                  href="https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Estava%20dando%20uma%20olhada%20na%20p%C3%A1gina%20e%20queria%20tirar%20uma%20d%C3%BAvida%20r%C3%A1pida%20com%20voc%C3%AAs."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 text-[11px] hover:text-white transition-colors font-light"
                >
                  (62)  9829-5803
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail size={12} className="text-gold mt-1 flex-shrink-0" />
                <a
                  href="mailto:contato@lumiere.com"
                  className="text-gray-400 text-[11px] hover:text-white transition-colors font-light"
                >
                  marycostapresentes@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={12} className="text-gold mt-1 flex-shrink-0" />
                <a
                  href="tel:1133334444"
                  className="text-gray-400 text-[11px] hover:text-white transition-colors font-light"
                >
                  (62 )  99811-1901
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={12} className="text-gold mt-1 flex-shrink-0" />
                <p className="text-gray-400 text-[11px] font-light">
                  Mambaí, GO · Brasil
                </p>
              </li>
            </ul>
          </div>
        </div>

        {/* Meios de Pagamento Section */}
        <div className="mt-12 mb-8 pt-8 border-t border-white/5">
          <div className="flex flex-col gap-5">
            <h4 className="text-white font-semibold text-[10px] tracking-[0.2em] uppercase opacity-70">
              meios de pagamento
            </h4>
            <div className="flex flex-wrap items-center gap-5 sm:gap-7 grayscale-[0.2] hover:grayscale-0 transition-all duration-500">
              {/* Elo */}
              <div className="h-6 w-auto flex items-center justify-center opacity-90">
                <img src="/images/payment/elo.png" alt="Elo" className="h-full w-auto object-contain" />
              </div>

              {/* Mastercard */}
              <div className="h-6 w-auto flex items-center justify-center opacity-90">
                <img src="/images/payment/mastercard.png" alt="Mastercard" className="h-full w-auto object-contain" />
              </div>

              {/* Visa */}
              <div className="h-5 w-auto flex items-center justify-center opacity-90">
                <img src="/images/payment/visa.png" alt="Visa" className="h-full w-auto object-contain" />
              </div>

              {/* Amex */}
              <div className="h-6 w-auto flex items-center justify-center opacity-90">
                <img src="/images/payment/amex.png" alt="American Express" className="h-full w-auto object-contain" />
              </div>

              {/* Diners */}

              {/* Hipercard */}

              {/* Boleto */}

              {/* Pix */}
              <div className="h-5 w-auto flex items-center justify-center opacity-100">
                <img src="/images/payment/pix.png" alt="Pix" className="h-full w-auto object-contain" />
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* Links */}
          <div className="flex flex-wrap items-center gap-4 text-[10px] text-gray-500 font-light">
            <a href="#" className="hover:text-white transition-colors">
              Termos de Serviço
            </a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">
              Política de Privacidade
            </a>
            <span>·</span>
            <a href="#" className="hover:text-white transition-colors">
              Política de Trocas
            </a>
          </div>

          {/* Copyright */}
          <p className="text-[10px] text-gray-500 font-light text-center md:text-right">
            © {currentYear} Mary costa presentes. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
