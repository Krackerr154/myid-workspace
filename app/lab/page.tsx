import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Panel } from '@/components/Panel';
import { Button } from '@/components/Button';

export const metadata: Metadata = {
  title: 'Lab',
  description: 'Experiments, projects, and ongoing research.',
};

export default function LabPage() {
  const projects = [
    {
      id: '1',
      title: 'Project Alpha',
      description:
        'A full-stack web application with real-time collaboration features. Built with React, Node.js, and WebSocket for seamless multi-user experiences.',
      tags: ['React', 'Node.js', 'WebSocket', 'MongoDB'],
      status: 'active' as const,
      link: '/lab/project-alpha',
    },
    {
      id: '2',
      title: 'Data Visualizer',
      description:
        'Interactive data visualization tool with advanced analytics and real-time charting capabilities.',
      tags: ['D3.js', 'TypeScript', 'Python', 'FastAPI'],
      status: 'active' as const,
      link: '/lab/data-visualizer',
    },
    {
      id: '3',
      title: 'ML Pipeline',
      description:
        'Automated machine learning pipeline for model training, evaluation, and deployment at scale.',
      tags: ['PyTorch', 'Docker', 'Kubernetes', 'MLflow'],
      status: 'archived' as const,
      link: '/lab/ml-pipeline',
    },
    {
      id: '4',
      title: 'API Gateway',
      description:
        'High-performance API gateway with rate limiting, caching, and authentication.',
      tags: ['Go', 'Redis', 'PostgreSQL'],
      status: 'draft' as const,
    },
  ];

  const experiments = [
    {
      id: '1',
      title: 'Performance Optimization Study',
      description:
        'Exploring different caching strategies and their impact on API response times.',
      status: 'running',
    },
    {
      id: '2',
      title: 'WebAssembly Integration',
      description:
        'Investigating the use of WASM for computationally intensive client-side operations.',
      status: 'completed',
    },
    {
      id: '3',
      title: 'Edge Computing Patterns',
      description:
        'Testing various edge deployment strategies and their effectiveness.',
      status: 'running',
    },
  ];

  return (
    <div className="flex flex-col">
      <Hero
        title="Lab"
        subtitle="Experiments, projects, and continuous learning"
        kicker="Innovation Space"
      />

      {/* Projects Section */}
      <section className="border-b border-border bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-2 text-3xl font-bold">Projects</h2>
            <p className="text-muted-foreground">
              Active and archived projects from various domains
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <Card
                key={project.id}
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
            ))}
          </div>
        </div>
      </section>

      {/* Experiments Section */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h2 className="mb-2 text-3xl font-bold">Active Experiments</h2>
            <p className="text-muted-foreground">
              Ongoing research and exploration
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {experiments.map((experiment) => (
              <Panel key={experiment.id} variant="default">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-semibold">
                      {experiment.title}
                    </h3>
                    <Chip
                      variant={
                        experiment.status === 'running' ? 'primary' : 'muted'
                      }
                      size="sm"
                    >
                      {experiment.status}
                    </Chip>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {experiment.description}
                  </p>
                </div>
              </Panel>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button variant="outline">View Experiment Logs →</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
