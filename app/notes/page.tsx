import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { Panel } from '@/components/Panel';
import { Chip } from '@/components/Chip';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Notes',
  description: 'Technical notes, learnings, and documentation.',
};

export default function NotesPage() {
  const notes = [
    {
      id: '1',
      title: 'Understanding React Server Components',
      excerpt:
        'Exploring the new paradigm of server-side rendering in React 18 and Next.js 13+. Server Components allow you to build components that render on the server, reducing the amount of JavaScript sent to the client.',
      content:
        'Server Components represent a fundamental shift in how we think about React...',
      date: '2025-10-20',
      tags: ['React', 'Next.js', 'SSR', 'Performance'],
      readTime: '8 min',
    },
    {
      id: '2',
      title: 'TypeScript Best Practices for Production',
      excerpt:
        'Type-safe patterns and advanced TypeScript features for building robust production applications. Learn about discriminated unions, type guards, and utility types.',
      content: 'TypeScript provides powerful tools for type safety...',
      date: '2025-10-15',
      tags: ['TypeScript', 'Patterns', 'Best Practices'],
      readTime: '12 min',
    },
    {
      id: '3',
      title: 'Deploying with Caddy and Reverse Proxy',
      excerpt:
        'Setting up a reverse proxy with automatic HTTPS using Caddy server. Caddy automatically obtains and renews TLS certificates from Let\'s Encrypt.',
      content: 'Caddy is a powerful web server with automatic HTTPS...',
      date: '2025-10-10',
      tags: ['DevOps', 'Caddy', 'HTTPS', 'Deployment'],
      readTime: '6 min',
    },
    {
      id: '4',
      title: 'Building Scalable APIs with Go',
      excerpt:
        'Lessons learned from building high-performance APIs using Go. Covering concurrency patterns, middleware design, and testing strategies.',
      content: 'Go excels at building concurrent server applications...',
      date: '2025-10-05',
      tags: ['Go', 'API', 'Backend', 'Performance'],
      readTime: '10 min',
    },
    {
      id: '5',
      title: 'Database Indexing Strategies',
      excerpt:
        'Understanding when and how to use database indexes effectively. Covering B-tree indexes, composite indexes, and query optimization.',
      content: 'Proper indexing is crucial for database performance...',
      date: '2025-09-28',
      tags: ['Database', 'PostgreSQL', 'Performance', 'SQL'],
      readTime: '15 min',
    },
    {
      id: '6',
      title: 'WebAssembly in Production',
      excerpt:
        'Practical experiences deploying WebAssembly modules in production environments. Performance benefits and integration challenges.',
      content: 'WebAssembly enables near-native performance in the browser...',
      date: '2025-09-20',
      tags: ['WebAssembly', 'Performance', 'Rust'],
      readTime: '9 min',
    },
  ];

  const categories = ['All', 'React', 'TypeScript', 'DevOps', 'Backend', 'Performance'];

  return (
    <div className="flex flex-col">
      <Hero
        title="Notes & Documentation"
        subtitle="Technical learnings, experiments, and knowledge sharing"
        kicker="Knowledge Base"
      />

      {/* Filter Section */}
      <section className="border-b border-border bg-background py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {categories.map((category) => (
              <Chip
                key={category}
                variant="interactive"
                size="default"
              >
                {category}
              </Chip>
            ))}
          </div>
        </div>
      </section>

      {/* Notes Grid */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <Link key={note.id} href={`/notes/${note.id}`}>
                <Panel variant="default" className="h-full transition-all hover:border-primary/50">
                  <div className="flex h-full flex-col space-y-4">
                    <div className="flex-1 space-y-3">
                      <h3 className="text-xl font-semibold">{note.title}</h3>
                      <p className="text-sm text-muted-foreground">
                        {note.excerpt}
                      </p>
                    </div>
                    <div className="space-y-3 border-t border-border pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {note.tags.map((tag) => (
                          <Chip key={tag} variant="muted" size="xs">
                            {tag}
                          </Chip>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <time>
                          {new Date(note.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </time>
                        <span>{note.readTime} read</span>
                      </div>
                    </div>
                  </div>
                </Panel>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
