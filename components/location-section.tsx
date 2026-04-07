"use client"

import React from "react"

export function LocationSection() {
    const mapEmbedUrl =
        "https://www.google.com/maps?q=Mary+Costa+Presentes+-+Rua+Capit%C3%A3o+Aguedo,+Qd+2A+Lt28,+N+247,+Mamba%C3%AD+-+GO,+73970-000&output=embed"
    const routeUrl =
        "https://www.google.com/maps/dir//Mary+Costa+Presentes+-+Rua+Capit%C3%A3o+Aguedo,+Qd+2A+Lt28,+N+247,+Mamba%C3%AD+-+GO,+73970-000/@-14.4900815,-46.1078852,18.96z/data=!4m16!1m7!3m6!1s0x9352054764e5fa6b:0xea0b886b3f733e62!2sMary+Costa+Presentes!8m2!3d-14.4901514!4d-46.1086488!16s%2Fg%2F11vs01kt_m!4m7!1m0!1m5!1m1!1s0x9352054764e5fa6b:0xea0b886b3f733e62!2m2!1d-46.1086488!2d-14.4901514?entry=ttu"

    return (
        <div className="max-w-[460px] mx-auto my-12 p-3 bg-white border border-gray-100 rounded-[24px] shadow-[0_15px_40px_-5px_rgba(0,0,0,0.1)] text-center transition-all duration-300">
            <div className="text-[10px] tracking-[0.22em] uppercase text-gold mb-3 font-semibold flex items-center justify-center gap-2">
                Nossa localização
            </div>

            <div className="overflow-hidden rounded-[18px] bg-gray-100 aspect-video relative">
                <iframe
                    src={mapEmbedUrl}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={false}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="grayscale-[0.1] hover:grayscale-0 transition-all duration-500 block"
                ></iframe>
            </div>

            <p className="mt-4 mb-4 text-[10px] leading-relaxed text-gray-500 font-medium px-4 uppercase tracking-widest">

            </p>

            <a
                href={routeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-12 py-4 rounded-xl bg-[#0f172a] text-white no-underline text-[11px] font-bold tracking-[0.15em] hover:bg-[#C9A84C] hover:text-black transition-all duration-300 shadow-lg uppercase"
            >
                INICIAR ROTA
            </a>
        </div>
    )
}
