import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { Panel } from '@/components/Panel';
import { Chip } from '@/components/Chip';
import { Button } from '@/components/Button';

export const metadata: Metadata = {
  title: 'API Documentation',
  description: 'API endpoints, authentication, and usage examples.',
};

export default function ApiPage() {
  const endpoints = [
    {
      method: 'GET',
      path: '/api/projects',
      description: 'List all projects with optional filtering',
      auth: 'Optional',
    },
    {
      method: 'POST',
      path: '/api/projects',
      description: 'Create a new project',
      auth: 'Required',
    },
    {
      method: 'GET',
      path: '/api/projects/:id',
      description: 'Get project details by ID',
      auth: 'Optional',
    },
    {
      method: 'POST',
      path: '/api/upload',
      description: 'Get presigned URL for file upload',
      auth: 'Required',
    },
    {
      method: 'GET',
      path: '/api/status',
      description: 'Check service health and status',
      auth: 'None',
    },
  ];

  return (
    <div className="flex flex-col">
      <Hero
        title="API Documentation"
        subtitle="RESTful API endpoints and integration guides"
        kicker="Developer Resources"
      />

      {/* Overview Section */}
      <section className="border-b border-border bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold">Getting Started</h2>
            <Panel variant="accent">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold">Base URL</h3>
                <code className="block rounded bg-muted p-4 font-mono text-sm">
                  https://your-domain.com/api
                </code>
                <h3 className="mt-6 text-xl font-semibold">Authentication</h3>
                <p className="text-muted-foreground">
                  Most endpoints require authentication. Include your API key in
                  the request headers:
                </p>
                <code className="block rounded bg-muted p-4 font-mono text-sm">
                  Authorization: Bearer YOUR_API_KEY
                </code>
              </div>
            </Panel>
          </div>
        </div>
      </section>

      {/* Endpoints Section */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-3xl font-bold">Available Endpoints</h2>
            <div className="space-y-4">
              {endpoints.map((endpoint, index) => (
                <Panel key={index} variant="default">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <Chip
                        variant={
                          endpoint.method === 'GET' ? 'primary' : 'default'
                        }
                        size="sm"
                      >
                        {endpoint.method}
                      </Chip>
                      <code className="font-mono text-sm text-foreground">
                        {endpoint.path}
                      </code>
                      <Chip
                        variant={
                          endpoint.auth === 'Required' ? 'muted' : 'default'
                        }
                        size="xs"
                      >
                        {endpoint.auth}
                      </Chip>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {endpoint.description}
                    </p>
                  </div>
                </Panel>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button variant="default">View Full API Reference →</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Code Example Section */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold">Example Request</h2>
            <Panel variant="default">
              <pre className="overflow-x-auto text-sm">
                <code className="font-mono">{`fetch('https://your-domain.com/api/projects', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
})
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error('Error:', error));`}</code>
              </pre>
            </Panel>
          </div>
        </div>
      </section>
    </div>
  );
}
