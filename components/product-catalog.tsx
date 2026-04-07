"use client"

import { useState } from "react"
import Image from "next/image"
import { MessageCircle, Sparkles } from "lucide-react"

const WHATSAPP_URL = "https://wa.me/5511999999999?text=Olá!%20Tenho%20interesse%20nos%20produtos%20da%20Lumière"

interface Product {
    id: number
    name: string
    type: string
    volume: string
    price: string
    oldPrice?: string
    cardPrice?: string
    image: string
    notes: string
    badge?: string
    category: "male" | "female" | "cream"
    whatsappLink?: string
}

const products: Product[] = [
    // Masculine (10)
    {
        id: 1,
        name: "Essencial Masculino 100ml",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 150,00",
        oldPrice: "R$ 279,90",
        cardPrice: "1x de R$ 160,00",
        image: "https://i.postimg.cc/XJvZvkTc/Chat-GPT-Image-25-de-mar-de-2026-22-14-46.png",
        notes: "Fragrância amadeirada intensa com notas ambaradas",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Essencial%20Masculino%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 2,
        name: "Kaiak 100ml",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 100,00",
        oldPrice: "R$ 189,90",
        cardPrice: "1x de R$ 110,00",
        image: "https://i.postimg.cc/Qdsdtq7j/Chat-GPT-Image-25-de-mar-de-2026-22-01-57.png",
        notes: "Explosão de frescor aquático e notas cítricas",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Kaiak%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 3,
        name: "Homem Coragio 100ml",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 180,00",
        oldPrice: "R$ 319,90",
        cardPrice: "1x de R$ 190,00",
        image: "https://i.postimg.cc/Y2ZRLdt0/Chat-GPT-Image-25-de-mar-de-2026-22-18-12.png",
        notes: "Fragrância marcante e sofisticada para o homem moderno",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Homem%20Coragio%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 4,
        name: "Malbec Tradicional 100ml",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 170,00",
        oldPrice: "R$ 209,90",
        cardPrice: "1x de R$ 180,00",
        image: "/images/prod-malbec-tradicional.jpg",
        notes: "Inspirado no universo dos vinhos, o amadeirado icônico",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Malbec%20Tradicional%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 5,
        name: "Malbec Magnetic 100ml",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 180,00",
        oldPrice: "R$ 239,90",
        cardPrice: "1x de R$ 190,00",
        image: "https://i.postimg.cc/Jnbr3TSN/Chat-GPT-Image-25-de-mar-de-2026-22-22-46.png",
        notes: "Fragrância magnética com elegância prateada",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Malbec%20Magnetic%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 6,
        name: "The Blend Tradicional 100ml",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 280,00",
        oldPrice: "R$ 359,90",
        cardPrice: "1x de R$ 295,00",
        image: "/images/prod-the-blend.jpg",
        notes: "Mestria na combinação de especiarias e madeiras nobres",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20The%20Blend%20Tradicional%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 7,
        name: "Zaad 95ml",
        type: "Perfume",
        volume: "95ml",
        price: "R$ 250,00",
        oldPrice: "R$ 329,90",
        cardPrice: "1x de R$ 265,00",
        image: "/images/prod-zaad.jpg",
        notes: "Refrescância sem limites para o homem viajante",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Zaad%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 8,
        name: "Arbo 100ml",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 130,00",
        oldPrice: "R$ 179,90",
        cardPrice: "1x de R$ 140,00",
        image: "/images/prod-arbo.jpg",
        notes: "Sinta a liberdade do ar puro e a conexão com a natureza",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Arbo%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 9,
        name: "Portinari 100ml",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 130,00",
        oldPrice: "R$ 194,90",
        cardPrice: "1x de R$ 140,00",
        image: "/images/prod-portinari.jpg",
        notes: "Obra de arte em fragrância, equilibrada e atemporal",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Portinari%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 10,
        name: "Womini Tradicional 100ml",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 150,00",
        oldPrice: "R$ 199,90",
        cardPrice: "1x de R$ 160,00",
        image: "/images/prod-uomini-black.jpg",
        notes: "Intensidade e elegância para homens decididos",
        category: "male",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Womini%20Tradicional%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },

    // Feminine (10)
    {
        id: 11,
        name: "  Essencial Feminino",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 150,00",
        oldPrice: "R$ 279,90",
        cardPrice: "1x de R$ 10,00",
        image: "https://i.postimg.cc/W3mMYqz0/Whats-App-Image-2026-03-25-at-22-22-52.jpg",
        notes: "Frasco rosé elegante com flores delicadas e toque suave de pêssego.",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Essencial%20Feminino%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 12,
        name: " O.U.I  Scapin",
        type: "Perfume",
        volume: "75ml",
        price: "R$ 280,00",
        oldPrice: "R$369,00",
        cardPrice: "1x de R$  295,00",
        image: "https://i.postimg.cc/1t5qMmgY/Whats-App-Image-2026-03-25-at-22-57-12.jpg",
        notes: "Sofisticado com flores delicadas e toque frutado de lichia",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20O.U.I%20Scapin%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 13,
        name: " Linda Colonia Feminina ",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 150,00",
        oldPrice: "R$ 209,90",
        cardPrice: "1x de R$ 160,00",
        image: "https://i.postimg.cc/DZBzz1wP/Whats-App-Image-2026-03-25-at-23-03-45.jpg",
        notes: "Perfume Linda frasco alto dourado",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20na%20Linda%20Colonia%20Feminina%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 14,
        name: " Egeo Choc",
        type: "Perfume",
        volume: "90ml",
        price: "R$ 120,00",
        oldPrice: "R$ 159,90",
        cardPrice: "1x de R$ 129,90",
        image: "https://i.postimg.cc/PrLqtpsb/Whats-App-Image-2026-03-25-at-23-00-32.jpg",
        notes: "Egeo Choc / Egeo Dolce frasco rosa claro",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Egeo%20Choc%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 15,
        name: " Lily",
        type: "Perfume",
        volume: "75ml",
        price: "R$130,00",
        oldPrice: "R$ 174,90",
        cardPrice: "1x de R$ ,138,00",
        image: "https://i.postimg.cc/qMLdHpgc/Whats-App-Image-2026-03-25-at-22-45-10.jpg",
        notes: "Frasco elegante dourado/âmbar com flores brancas e baunilha",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Liz%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 16,
        name: " Floratta Red",
        type: "Perfume",
        volume: "75ml",
        price: "R$ 130,00",
        oldPrice: "R$ 164,90",
        cardPrice: "1x de R$ 138,00",
        image: "https://i.postimg.cc/g05Wt4r9/Whats-App-Image-2026-03-25-at-23-02-10.jpg",
        notes: "Floratta Red frasco vermelho com flores vermelhas",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Floratta%20Red%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 17,
        name: " Una blush",
        type: "Perfume",
        volume: "50ml",
        price: "R$190,00",
        oldPrice: "R$ 319,90",
        cardPrice: "1x de R$ 200,00",
        image: "https://i.postimg.cc/R0wR2ZZt/Whats-App-Image-2026-03-25-at-22-33-48.jpg",
        notes: "Her Code frasco preto com alça dourada",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Una%20Blush%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 18,
        name: " Coffe woman seduction",
        type: "Perfume",
        volume: "75ml",
        price: "R$ 170,00",
        oldPrice: "R$ 219,90",
        cardPrice: "1x de R$ 180,00",
        image: "https://i.postimg.cc/HsSPtnVZ/Whats-App-Image-2026-03-25-at-22-31-53.jpg",
        notes: "Una Blush / frasco rosa claro com frutas suaves",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Coffee%20Woman%20Seduction%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 19,
        name: "Ilia secreto",
        type: "Perfume",
        volume: "50ml",
        price: "R$ 120,00",
        oldPrice: "R$ 199,90",
        cardPrice: "1x de R$ 130,00",
        image: "https://i.postimg.cc/pVz03kyZ/Whats-App-Image-2026-03-25-at-22-29-43.jpg",
        notes: "Essencial feminino rosé/nude com madeiras",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Il%C3%ADa%20Secreto%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 20,
        name: "Her Code Perfume",
        type: "Perfume",
        volume: "100ml",
        price: "R$ 180,00",
        oldPrice: "R$ 239,90",
        cardPrice: "1x de R$ 190,00",
        image: "https://i.postimg.cc/KvCDz26v/Whats-App-Image-2026-03-25-at-22-58-38.jpg",
        notes: "Coffee Woman Seduction / frasco rosa intenso",
        category: "female",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Her%20Code%20Perfume%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },

    // Kits and Moisturizers (10)
    {
        id: 21,
        name: "Kit Liz",
        type: "Presente",
        volume: "Kit Especial",
        price: "R$ 160,00",
        oldPrice: "R$ 234,80",
        cardPrice: "1x de R$ 170,00",
        image: "/images/kit-liz.jpg",
        notes: "Presente sofisticado com fragrância rosé envolvente",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Kit%20Liz%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 22,
        name: "Kit Glamour",
        type: "Presente",
        volume: "Kit Especial",
        price: "R$ 170,00",
        oldPrice: "R$ 256,80",
        cardPrice: "1x de R$ 195,00",
        image: "/images/kit-glamour.jpg",
        notes: "Kit sofisticado com notes douradas e florais brancas",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Kit%20Glamour%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 23,
        name: "Kit Linda",
        type: "Presente",
        volume: "Kit Especial",
        price: "R$ 190,00",
        oldPrice: "R$ 279,70",
        cardPrice: "1x de R$ 200,00",
        image: "/images/kit-linda.jpg",
        notes: "Fragrância radiante em um kit completo de cuidados",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Kit%20Linda%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 24,
        name: "Kit Egeo Dolce",
        type: "Presente",
        volume: "Kit Especial",
        price: "R$ 160,00",
        oldPrice: "R$ 235,70",
        cardPrice: "1x de R$ 170,00",
        image: "/images/kit-egeo-dolce.jpg",
        notes: "Toque adocicado e divertido em uma embalagem exclusiva",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Kit%20Egeo%20Dolce%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 25,
        name: "Kit Lily",
        type: "Presente",
        volume: "Kit Especial",
        price: "R$ 290,00",
        oldPrice: "R$ 397,70",
        cardPrice: "1x de R$ 340,00",
        image: "https://i.postimg.cc/MTPv5qzr/3.png",
        notes: "O auge da sofisticação com o toque acetinado de Lily",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Kit%20Lily%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 26,
        name: "Creme Natura Todo Dia 400ml",
        type: "Hidratante",
        volume: "400ml",
        price: "R$ 50,00",
        oldPrice: "R$ 78,90",
        cardPrice: "1x de R$ 55,00",
        image: "https://i.postimg.cc/sXDM5vC5/1.png",
        notes: "Nutrição prebiótica que se adapta às mudanças da sua pele",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Creme%20Natura%20Todo%20Dia%20400ml%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 27,
        name: "Creme Nativa Spa 400ml",
        type: "Hidratante",
        volume: "400ml",
        price: "R$ 70,00",
        oldPrice: "R$ 86,90",
        cardPrice: "1x de R$ 75,00",
        image: "https://i.postimg.cc/85Kj4NTH/2.png",
        notes: "Pele cheia de vida e perfumação marcante por todo o dia",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Creme%20Nativa%20Spa%20400ml%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 28,
        name: "Creme Acetinado Lily 250g",
        type: "Creme Acetinado",
        volume: "250g",
        price: "R$ 120,00",
        oldPrice: "R$ 144,90",
        cardPrice: "1x de R$ 126,00",
        image: "https://i.postimg.cc/RZDsknG2/4.jpg",
        notes: "Textura com toque de seda e fragrância inconfundível",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Creme%20Acetinado%20Lily%20250g%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 29,
        name: "Creme Acetinado Elysee 250g",
        type: "Creme Acetinado",
        volume: "250g",
        price: "R$ 120,00",
        oldPrice: "R$ 144,90",
        cardPrice: "1x de R$ 126,00",
        image: "https://i.postimg.cc/9M8rbCcg/4.png",
        notes: "Hidratação intensa e sofisticada para momentos especiais",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Creme%20Acetinado%20Elysee%20250g%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
    {
        id: 30,
        name: "Creme Cuide-se Bem 400ml",
        type: "Hidratante",
        volume: "400ml",
        price: "R$ 50,00",
        oldPrice: "R$ 74,90",
        cardPrice: "1x de R$ 55,00",
        image: "https://i.postimg.cc/Nf1rqhDF/Design-sem-nome.png",
        notes: "Hidratação diária com cheirinho delicioso e rápida absorção",
        category: "cream",
        whatsappLink: "https://wa.me/556298295803?text=Oi%2C%20tudo%20bem%3F%20Eu%20estava%20dando%20uma%20olhada%20no%20Creme%20Cuide-se%20Bem%20400ml%20na%20p%C3%A1gina%20de%20voc%C3%AAs%E2%80%A6%20voc%C3%AAs%20ainda%20t%C3%AAm%20dispon%C3%ADvel%3F"
    },
]

function ProductCard({ product }: { product: Product }) {
    const [showWhatsApp, setShowWhatsApp] = useState(false)

    const whatsappLink = `https://wa.me/5511999999999?text=Olá!%20Tenho%20interesse%20no%20produto%20${encodeURIComponent(product.name)}%20da%20Lumière`

    return (
        <div className="group bg-white premium-border-beam transition-all duration-300 flex flex-col h-full shadow-sm hover:shadow-md">
            <div className="relative aspect-[4/5] overflow-hidden bg-white p-4">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
                {product.badge && (
                    <div className="absolute top-4 left-4 z-10 bg-gold text-white text-[10px] tracking-widest uppercase font-bold px-3 py-1 shadow-sm">
                        {product.badge}
                    </div>
                )}
            </div>

            <div className="p-5 flex flex-col flex-1">
                <div className="mb-3">
                    <p className="text-gold text-[10px] tracking-[0.2em] uppercase font-bold mb-1">
                        {product.type}
                    </p>
                    <h3 className="font-serif text-gray-900 text-xl font-medium leading-tight group-hover:text-gold transition-colors">
                        {product.name}
                    </h3>
                    <p className="text-gray-400 text-xs mt-1">{product.volume}</p>
                </div>

                <div className="flex items-start gap-2 mb-4">
                    <Sparkles size={14} className="text-gold/60 shrink-0 mt-0.5" />
                    <p className="text-gray-500 text-[11px] italic leading-relaxed line-clamp-2">
                        {product.notes}
                    </p>
                </div>

                <div className="mt-auto">
                    <div className="flex flex-col py-3 border-y border-gray-50 mb-4">
                        {product.oldPrice && (
                            <span className="text-gray-400 text-xs line-through mb-1 font-poppins font-medium">
                                De: {product.oldPrice}
                            </span>
                        )}
                        <div className="flex items-baseline gap-2">
                            <span className="text-gray-900 font-poppins text-xl font-semibold">
                                Por: {product.price}
                            </span>
                            <span className="text-gray-500 text-[10px] font-medium">
                                (Pix ou dinheiro)
                            </span>
                        </div>
                        {product.cardPrice && (
                            <span className="text-gray-600 text-xs mt-1 font-poppins font-medium">
                                Cartão: {product.cardPrice}
                            </span>
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        {product.whatsappLink ? (
                            <a
                                href={product.whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-gray-900 text-white text-[10px] tracking-[0.2em] uppercase font-bold py-3 hover:bg-gold transition-colors flex items-center justify-center gap-2"
                            >
                                Saiba Mais
                            </a>
                        ) : !showWhatsApp ? (
                            <button
                                onClick={() => setShowWhatsApp(true)}
                                className="w-full bg-gray-900 text-white text-[10px] tracking-[0.2em] uppercase font-bold py-3 hover:bg-gold transition-colors flex items-center justify-center gap-2"
                            >
                                Saiba Mais
                            </button>
                        ) : (
                            <a
                                href={whatsappLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-[#25D366] text-white text-[10px] tracking-[0.2em] uppercase font-bold py-3 hover:bg-[#128C7E] transition-colors flex items-center justify-center gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300"
                            >
                                <MessageCircle size={14} />
                                Comprar no WhatsApp
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

function SectionHeading({ title }: { title: string }) {
    return (
        <div className="flex flex-col mb-12">
            <div className="flex items-center gap-4 mb-4">
                <div className="h-[1px] flex-1 bg-gold/30" />
                <h2 className="font-serif text-2xl lg:text-3xl font-light text-gray-900 tracking-[0.1em] text-center px-4">
                    {title}
                </h2>
                <div className="h-[1px] flex-1 bg-gold/30" />
            </div>
        </div>
    )
}

export function ProductCatalog() {
    const maleProducts = products.filter(p => p.category === "male")
    const femaleProducts = products.filter(p => p.category === "female")
    const creamProducts = products.filter(p => p.category === "cream")

    const scrollToSection = (id: string) => {
        const element = document.getElementById(id)
        if (element) {
            const offset = 100 // Adjustable offset for fixed headers
            const bodyRect = document.body.getBoundingClientRect().top
            const elementRect = element.getBoundingClientRect().top
            const elementPosition = elementRect - bodyRect
            const offsetPosition = elementPosition - offset

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            })
        }
    }

    return (
        <section id="produtos" className="bg-white py-24 transition-colors duration-700">
            <div className="max-w-7xl mx-auto px-6">
                {/* Intro */}
                <div className="text-center mb-16">
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-px w-12 bg-gold" />
                        <span className="text-gold text-[11px] tracking-[0.4em] uppercase font-bold">
                            Catálogo Exclusivo
                        </span>
                        <div className="h-px w-12 bg-gold" />
                    </div>
                    <h2 className="font-serif text-4xl lg:text-5xl font-light text-gray-900 mb-6">
                        Fragrâncias <em className="not-italic text-gold italic">Escolhidas</em>
                    </h2>
                    <p className="text-gray-500 text-lg max-w-2xl mx-auto font-light leading-relaxed">
                        Nossa seleção premium de perfumes e hidratantes, desenvolvida para quem busca elegância e sofisticação em cada detalhe.
                    </p>
                </div>
 
                {/* Navigation Bar */}
                <div id="categorias" className="flex flex-wrap items-center justify-center gap-4 mb-24">
                    <button
                        onClick={() => scrollToSection("male-collection")}
                        className="bg-white border border-gold hover:bg-gold hover:text-white text-gold text-[11px] tracking-[0.2em] uppercase font-bold px-8 py-3 rounded-sm transition-all duration-300 shadow-sm hover:shadow-gold/20"
                    >
                        Coleção Masculina
                    </button>
                    <button
                        onClick={() => scrollToSection("female-collection")}
                        className="bg-white border border-gold hover:bg-gold hover:text-white text-gold text-[11px] tracking-[0.2em] uppercase font-bold px-8 py-3 rounded-sm transition-all duration-300 shadow-sm hover:shadow-gold/20"
                    >
                        Coleção Feminina
                    </button>
                    <button
                        onClick={() => scrollToSection("cream-collection")}
                        className="bg-white border border-gold hover:bg-gold hover:text-white text-gold text-[11px] tracking-[0.2em] uppercase font-bold px-8 py-3 rounded-sm transition-all duration-300 shadow-sm hover:shadow-gold/20"
                    >
                        Kits e Hidratantes
                    </button>
                </div>

                {/* Categories */}
                <div className="space-y-32">
                    {/* Masculine */}
                    <div id="male-collection">
                        <SectionHeading title="COLEÇÃO MASCULINA" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {maleProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>

                    <div className="h-px w-full bg-gold/10" />

                    {/* Feminine */}
                    <div id="female-collection">
                        <SectionHeading title="COLEÇÃO FEMININA" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {femaleProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>

                    <div className="h-px w-full bg-gold/10" />

                    {/* Creams */}
                    <div id="cream-collection">
                        <SectionHeading title="KITS E HIDRATANTES" />
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {creamProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
