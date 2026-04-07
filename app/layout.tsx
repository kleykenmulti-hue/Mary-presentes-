import type { Metadata } from 'next'
import { Inter, Cormorant_Garamond, Poppins } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-poppins',
})

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-cormorant',
})

export const metadata: Metadata = {
  title: 'Lumière Parfum — Perfumaria & Presentes Premium',
  description:
    'Descubra fragrâncias exclusivas e presentes sofisticados. Perfumes nacionais e importados com entrega para todo o Brasil. Atendimento via WhatsApp.',
  keywords: 'perfume, perfumaria, presente, fragrância, importado, nacional, kit perfume',
  openGraph: {
    title: 'Lumière Parfum — Perfumaria & Presentes Premium',
    description: 'Fragrâncias exclusivas que marcam momentos inesquecíveis.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} ${cormorant.variable} ${poppins.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
