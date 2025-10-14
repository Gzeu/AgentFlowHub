import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: {
    default: 'AgentFlowHub - AI Workflow Orchestration Platform',
    template: '%s | AgentFlowHub'
  },
  description: '🤖 Platformă inteligentă de orchestrare AI cu workflow vizual, automatizare agenților și integrare API modernă. Construit cu Next.js, TypeScript și React Flow.',
  keywords: [
    'ai automation',
    'workflow builder', 
    'ai agents',
    'no-code',
    'typescript',
    'nextjs',
    'openai',
    'agent orchestration'
  ],
  authors: [{ name: 'George Pricop', url: 'https://github.com/Gzeu' }],
  creator: 'George Pricop',
  publisher: 'AgentFlowHub',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://agentflowhub.vercel.app',
    title: 'AgentFlowHub - AI Workflow Orchestration Platform',
    description: 'Build intelligent workflows with AI agents, visual automation, and modern integrations.',
    siteName: 'AgentFlowHub',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AgentFlowHub - AI Workflow Orchestration Platform',
    description: 'Build intelligent workflows with AI agents, visual automation, and modern integrations.',
    creator: '@GeorgePricop',
  },
  manifest: '/manifest.json',
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={inter.className}>
        <div className="relative flex min-h-screen flex-col">
          <div className="flex-1">{children}</div>
        </div>
      </body>
    </html>
  )
}