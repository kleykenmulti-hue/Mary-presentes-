"use client"

import React, { useEffect, useCallback } from "react"
import Image from "next/image"
import useEmblaCarousel from "embla-carousel-react"

const HERO_IMAGES = [
    { src: "/images/hero-1.jpg", alt: "Campanha Lumière - Fragrância Exclusiva 1" },
    { src: "/images/hero-2.jpg", alt: "Campanha Lumière - Fragrância Exclusiva 2" },
    { src: "/images/hero-3.jpg", alt: "Campanha Lumière - Fragrância Exclusiva 3" },
    { src: "/images/hero-4.jpg", alt: "Campanha Lumière - Fragrância Exclusiva 4" },
    { src: "/images/hero-5.jpg", alt: "Campanha Lumière - Fragrância Exclusiva 5" },
    { src: "/images/hero-6.jpg", alt: "Campanha Lumière - Fragrância Exclusiva 6" },
    { src: "/images/hero-7.jpg", alt: "Campanha Lumière - Fragrância Exclusiva 7" },
    { src: "/images/hero-8.jpg", alt: "Campanha Lumière - Fragrância Exclusiva 8" },
    { src: "/images/hero-9.jpg", alt: "Campanha Lumière - Fragrância Exclusiva 9" },
]

export function HeroCarousel() {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        duration: 80, // Lento e suave
        skipSnaps: false
    })

    const onSelect = useCallback(() => {
        if (!emblaApi) return
    }, [emblaApi])

    useEffect(() => {
        if (!emblaApi) return

        onSelect()
        emblaApi.on("select", onSelect)

        // Autoplay manual já que não temos o plugin instalado
        const intervalId = setInterval(() => {
            if (emblaApi) emblaApi.scrollNext()
        }, 5000) // Troca a cada 5 segundos

        return () => {
            clearInterval(intervalId)
            emblaApi.off("select", onSelect)
        }
    }, [emblaApi, onSelect])

    return (
        <div className="overflow-hidden w-full h-full rounded-2xl md:rounded-3xl shadow-2xl" ref={emblaRef}>
            <div className="flex w-full h-full">
                {HERO_IMAGES.map((image, index) => (
                    <div
                        key={index}
                        className="relative flex-[0_0_100%] min-w-0 h-full"
                    >
                        <Image
                            src={image.src}
                            alt={image.alt}
                            fill
                            className="object-cover"
                            priority={index === 0}
                            sizes="(max-width: 640px) 256px, (max-width: 1024px) 320px, 440px"
                        />
                    </div>
                ))}
            </div>
        </div>
    )
}
