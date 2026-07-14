import type { Metadata } from 'next'
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ subsets:['latin'], variable:'--font-space-grotesk', weight:['400','500','600','700'] })
const inter        = Inter({ subsets:['latin'], variable:'--font-inter', weight:['400','500','600'] })
const jetbrains    = JetBrains_Mono({ subsets:['latin'], variable:'--font-jetbrains', weight:['400','500'] })

export const metadata: Metadata = {
  title: 'Tristan H. Ranera — AI Automation Specialist',
  description: 'AI Automation Specialist, CRM & Workflow expert from Sorsogon, Philippines.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      {/* NO background color here — sections control their own bg */}
      <body className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable} font-body antialiased`}>
        {children}
      </body>
    </html>
  )
}
