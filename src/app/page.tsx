import Link from 'next/link'
import { ArrowRight, Bot, Workflow, Zap, Shield, Users, TrendingUp } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-4 lg:px-6 h-14 flex items-center border-b">
        <Link className="flex items-center justify-center" href="/">
          <Bot className="h-6 w-6 text-primary" />
          <span className="ml-2 text-lg font-bold gradient-text">AgentFlowHub</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#pricing">
            Pricing
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/docs">
            Docs
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard">
            Dashboard
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                  Build Intelligent{' '}
                  <span className="gradient-text">AI Workflows</span>{' '}
                  Visually
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-500 md:text-xl dark:text-gray-400">
                  🤖 Platformă inteligentă de orchestrare AI cu workflow vizual, automatizare agenților și integrare API modernă. 
                  Construit pentru dezvoltatori și echipe moderne.
                </p>
              </div>
              <div className="space-x-4">
                <Link
                  href="/dashboard"
                  className="inline-flex h-9 items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  Start Building
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
                <Link
                  href="https://github.com/Gzeu/AgentFlowHub"
                  className="inline-flex h-9 items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  View on GitHub
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">✨ Features Principale</h2>
                <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed dark:text-gray-400">
                  Totul ce ai nevoie pentru a construi și orchestriona agenți AI moderni cu interfață vizuală intuitivă.
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
              <div className="flex flex-col items-center space-y-4 text-center">
                <Workflow className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">🎯 Workflow Vizual</h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Editor drag & drop intuitiv pentru construirea fluxurilor AI complexe cu node-uri pre-construite.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <Bot className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">🤖 Multi-Agent Systems</h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Orchestrare inteligentă de agenți AI specializați cu comunicare inter-agenți și task distribution.
                  </p>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <Zap className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="text-xl font-bold">⚡ Performance Enterprise</h3>
                  <p className="text-gray-500 dark:text-gray-400">
                    Execuție paralelă optimizată, scalare automată și monitoring în timp real pentru producție.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <div className="grid gap-6 lg:grid-cols-3 lg:gap-12">
              <div className="flex flex-col items-center space-y-4 text-center">
                <Shield className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">99.9%</h3>
                  <p className="text-gray-500 dark:text-gray-400">Uptime SLA</p>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <Users className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">10K+</h3>
                  <p className="text-gray-500 dark:text-gray-400">Concurrent Users</p>
                </div>
              </div>
              <div className="flex flex-col items-center space-y-4 text-center">
                <TrendingUp className="h-12 w-12 text-primary" />
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold">&lt;50ms</h3>
                  <p className="text-gray-500 dark:text-gray-400">Average Latency</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="w-full py-12 md:py-24 lg:py-32 bg-primary">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center text-primary-foreground">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  🚀 Ready to Start Building?
                </h2>
                <p className="mx-auto max-w-[600px] text-primary-foreground/80 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  Începe să construiești workflow-uri AI inteligente în mai puțin de 5 minute. 
                  Nu e nevoie de card de credit.
                </p>
              </div>
              <div className="space-x-4">
                <Link
                  href="/dashboard"
                  className="inline-flex h-9 items-center justify-center rounded-md bg-primary-foreground px-4 py-2 text-sm font-medium text-primary shadow transition-colors hover:bg-primary-foreground/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
                >
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          © 2024 AgentFlowHub. Built with ❤️ by{' '}
          <Link href="https://github.com/Gzeu" className="hover:text-primary transition-colors">
            George Pricop
          </Link>
        </p>
        <nav className="sm:ml-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:text-primary transition-colors" href="/privacy">
            Privacy Policy
          </Link>
          <Link className="text-xs hover:text-primary transition-colors" href="/terms">
            Terms of Service
          </Link>
          <Link className="text-xs hover:text-primary transition-colors" href="https://github.com/Gzeu/AgentFlowHub">
            GitHub
          </Link>
        </nav>
      </footer>
    </div>
  )
}