import { Hero } from '@/components/Hero';
import { Chip } from '@/components/Chip';
import { Card } from '@/components/Card';
import { Panel } from '@/components/Panel';
import { Button } from '@/components/Button';
import Link from 'next/link';

export default function HomePage() {
  const quickLinks = [
    { label: 'Lab', href: '/lab', icon: '🧪' },
    { label: 'API', href: '/api', icon: '⚡' },
    { label: 'Status', href: '/status', icon: '📊' },
    { label: 'Notes', href: '/notes', icon: '📝' },
    { label: 'Resume', href: '/resume', icon: '📄' },
  ];

  const projects = [
    {
      id: '1',
      title: 'Project Alpha',
      description:
        'A full-stack web application with real-time collaboration features.',
      tags: ['React', 'Node.js', 'WebSocket'],
      status: 'active' as const,
      link: '/lab/project-alpha',
    },
    {
      id: '2',
      title: 'Data Visualizer',
      description:
        'Interactive data visualization tool with advanced analytics.',
      tags: ['D3.js', 'TypeScript', 'Python'],
      status: 'active' as const,
      link: '/lab/data-visualizer',
    },
    {
      id: '3',
      title: 'ML Pipeline',
      description: 'Automated machine learning pipeline for model training.',
      tags: ['PyTorch', 'Docker', 'Kubernetes'],
      status: 'archived' as const,
      link: '/lab/ml-pipeline',
    },
  ];

  const notes = [
    {
      id: '1',
      title: 'Understanding React Server Components',
      excerpt:
        'Exploring the new paradigm of server-side rendering in React 18 and Next.js 13+.',
      date: '2025-10-20',
      tags: ['React', 'Next.js', 'SSR'],
    },
    {
      id: '2',
      title: 'TypeScript Best Practices',
      excerpt:
        'Type-safe patterns and advanced TypeScript features for production applications.',
      date: '2025-10-15',
      tags: ['TypeScript', 'Patterns'],
    },
    {
      id: '3',
      title: 'Deploying with Caddy',
      excerpt:
        'Setting up a reverse proxy with automatic HTTPS using Caddy server.',
      date: '2025-10-10',
      tags: ['DevOps', 'Caddy', 'HTTPS'],
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <Hero
        title="Welcome to My Workspace"
        subtitle="Building, experimenting, and documenting the journey"
        kicker="Hello, I'm a developer"
      />

      {/* Quick Links Section */}
      <section className="border-b border-border/50 bg-background py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-3 animate-fade-in">
            {quickLinks.map((link, index) => (
              <Link key={link.href} href={link.href}>
                <Chip 
                  variant="interactive" 
                  icon={link.icon}
                  className="animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
                >
                  {link.label}
                </Chip>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="border-b border-border/50 bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between animate-fade-in">
            <h2 className="text-3xl font-bold gradient-text">Featured Projects</h2>
            <Link href="/lab">
              <Button variant="outline" size="sm">
                View All →
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              >
                <Card
                  title={project.title}
                  description={project.description}
                  footer={
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <Chip key={tag} variant="default" size="sm">
                          {tag}
                        </Chip>
                      ))}
                    </div>
                  }
                  status={project.status}
                  link={project.link}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notes Section */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex items-center justify-between animate-fade-in">
            <h2 className="text-3xl font-bold gradient-text">Recent Notes</h2>
            <Link href="/notes">
              <Button variant="outline" size="sm">
                View All →
              </Button>
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note, index) => (
              <div
                key={note.id}
                className="animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
              >
                <Panel variant="default">
                  <div className="space-y-3">
                    <div>
                      <h3 className="mb-2 text-xl font-semibold">
                        {note.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {note.excerpt}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <time className="text-xs text-muted-foreground">
                        {new Date(note.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </time>
                      <div className="flex flex-wrap gap-1">
                        {note.tags.map((tag) => (
                          <Chip key={tag} variant="muted" size="xs">
                            {tag}
                          </Chip>
                        ))}
                      </div>
                    </div>
                  </div>
                </Panel>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
