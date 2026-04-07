export function AnnouncementBar() {
  const messages = [
    "",
    "Embalagem Premium em Todos os Pedidos",
    "Envio para Todo o Brasil",
    "Atendimento Personalizado via WhatsApp",
    "Troca Garantida em 7 Dias",
    "Mais de 500 Fragrâncias Disponíveis",
  ]

  const doubled = [...messages, ...messages]

  return (
    <div className="bg-gold overflow-hidden py-1.5">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((msg, i) => (
          <span key={i} className="flex items-center gap-6 mx-6">
            <span className="text-dark-bg text-[10px] tracking-[0.25em] uppercase font-medium">
              {msg}
            </span>
            <span className="text-dark-bg/50 text-[8px]">◆</span>
          </span>
        ))}
      </div>
    </div>
  )
}
