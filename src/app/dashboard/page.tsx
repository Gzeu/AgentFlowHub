import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Bot, Plus, Workflow, Zap, BarChart3 } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Manage your AI workflows and agents',
}

export default function DashboardPage() {
  // Mock data - în viitor va veni din database
  const stats = {
    workflows: 12,
    agents: 8,
    executions: 1247,
    successRate: 98.5
  }

  const recentWorkflows = [
    {
      id: 1,
      name: 'Content Generation Pipeline',
      status: 'active',
      lastRun: '2 hours ago',
      executions: 45
    },
    {
      id: 2, 
      name: 'Customer Support Automation',
      status: 'active',
      lastRun: '5 minutes ago',
      executions: 128
    },
    {
      id: 3,
      name: 'Data Processing Workflow',
      status: 'draft',
      lastRun: 'Never',
      executions: 0
    }
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="px-6 h-14 flex items-center border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <Link className="flex items-center justify-center" href="/">
          <Bot className="h-6 w-6 text-primary" />
          <span className="ml-2 text-lg font-bold gradient-text">AgentFlowHub</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium text-primary" href="/dashboard">
            Dashboard
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard/workflows">
            Workflows
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard/agents">
            Agents
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="/dashboard/settings">
            Settings
          </Link>
        </nav>
      </header>

      <main className="flex-1 p-6">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Welcome Section */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Welcome back! 👋</h1>
            <p className="text-muted-foreground">
              Here's what's happening with your AI workflows today.
            </p>
          </div>

          {/* Stats Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-sm font-medium">Total Workflows</h3>
                <Workflow className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{stats.workflows}</div>
              <p className="text-xs text-muted-foreground">
                +2 from last month
              </p>
            </div>

            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-sm font-medium">Active Agents</h3>
                <Bot className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{stats.agents}</div>
              <p className="text-xs text-muted-foreground">
                +1 from last week
              </p>
            </div>

            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-sm font-medium">Executions</h3>
                <Zap className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{stats.executions.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">
                +12% from last month
              </p>
            </div>

            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
              <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                <h3 className="tracking-tight text-sm font-medium">Success Rate</h3>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </div>
              <div className="text-2xl font-bold">{stats.successRate}%</div>
              <p className="text-xs text-muted-foreground">
                +0.5% from last week
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="p-6">
              <h3 className="text-lg font-semibold mb-4">🚀 Quick Actions</h3>
              <div className="grid gap-4 md:grid-cols-3">
                <Link 
                  href="/dashboard/workflows/new"
                  className="flex items-center p-4 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="rounded-full bg-primary/10 p-2 group-hover:bg-primary/20 transition-colors">
                      <Plus className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Create Workflow</h4>
                      <p className="text-sm text-muted-foreground">Build a new AI workflow</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>

                <Link 
                  href="/dashboard/agents/new"
                  className="flex items-center p-4 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="rounded-full bg-primary/10 p-2 group-hover:bg-primary/20 transition-colors">
                      <Bot className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">New Agent</h4>
                      <p className="text-sm text-muted-foreground">Configure an AI agent</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>

                <Link 
                  href="/dashboard/templates"
                  className="flex items-center p-4 rounded-lg border-2 border-dashed border-muted-foreground/25 hover:border-primary/50 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="rounded-full bg-primary/10 p-2 group-hover:bg-primary/20 transition-colors">
                      <Workflow className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-medium">Browse Templates</h4>
                      <p className="text-sm text-muted-foreground">Start from a template</p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              </div>
            </div>
          </div>

          {/* Recent Workflows */}
          <div className="rounded-lg border bg-card text-card-foreground shadow-sm">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">📊 Recent Workflows</h3>
                <Link 
                  href="/dashboard/workflows"
                  className="text-sm text-primary hover:underline"
                >
                  View all
                </Link>
              </div>
              <div className="space-y-4">
                {recentWorkflows.map((workflow) => (
                  <div key={workflow.id} className="flex items-center justify-between p-4 rounded-lg border">
                    <div className="flex items-center space-x-4">
                      <div className="rounded-full bg-primary/10 p-2">
                        <Workflow className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">{workflow.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Last run: {workflow.lastRun} • {workflow.executions} executions
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        workflow.status === 'active' 
                          ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                          : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200'
                      }`}>
                        {workflow.status}
                      </span>
                      <Link
                        href={`/dashboard/workflows/${workflow.id}`}
                        className="text-primary hover:underline text-sm"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Getting Started */}
          <div className="rounded-lg border bg-gradient-to-r from-primary/10 to-accent/10 p-6">
            <h3 className="text-lg font-semibold mb-2">🎯 Getting Started</h3>
            <p className="text-muted-foreground mb-4">
              New to AgentFlowHub? Here are some resources to help you get started:
            </p>
            <div className="flex flex-wrap gap-2">
              <Link 
                href="/docs/quickstart"
                className="inline-flex items-center px-3 py-1 rounded-full bg-primary text-primary-foreground text-sm hover:bg-primary/90 transition-colors"
              >
                📚 Quick Start Guide
              </Link>
              <Link 
                href="/docs/examples"
                className="inline-flex items-center px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm hover:bg-secondary/90 transition-colors"
              >
                💡 Examples
              </Link>
              <Link 
                href="/community"
                className="inline-flex items-center px-3 py-1 rounded-full bg-accent text-accent-foreground text-sm hover:bg-accent/90 transition-colors"
              >
                🤝 Join Community
              </Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}