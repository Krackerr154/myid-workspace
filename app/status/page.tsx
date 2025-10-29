import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { Panel } from '@/components/Panel';
import { Chip } from '@/components/Chip';

export const metadata: Metadata = {
  title: 'System Status',
  description: 'Real-time system health and service status monitoring.',
};

export default function StatusPage() {
  const services = [
    {
      name: 'API Server',
      status: 'operational',
      uptime: '99.98%',
      latency: '45ms',
    },
    {
      name: 'Database',
      status: 'operational',
      uptime: '99.99%',
      latency: '12ms',
    },
    {
      name: 'Storage Service',
      status: 'operational',
      uptime: '99.95%',
      latency: '28ms',
    },
    {
      name: 'CDN',
      status: 'degraded',
      uptime: '99.82%',
      latency: '156ms',
    },
  ];

  const incidents = [
    {
      title: 'CDN Performance Degradation',
      status: 'investigating',
      timestamp: '2025-10-28 14:30 UTC',
      description:
        'We are currently investigating elevated latency on the CDN service.',
    },
    {
      title: 'Scheduled Maintenance',
      status: 'scheduled',
      timestamp: '2025-10-30 02:00 UTC',
      description:
        'Database maintenance window scheduled. Expected downtime: 30 minutes.',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'operational':
        return 'bg-green-500';
      case 'degraded':
        return 'bg-yellow-500';
      case 'outage':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="flex flex-col">
      <Hero
        title="System Status"
        subtitle="Real-time monitoring of all services"
        kicker="Health Dashboard"
      />

      {/* Overall Status */}
      <section className="border-b border-border bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Panel variant="accent">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">All Systems Operational</h2>
                  <p className="mt-2 text-muted-foreground">
                    Minor performance issues with CDN service
                  </p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500">
                  <span className="text-2xl" aria-label="Status: Operational">
                    ✓
                  </span>
                </div>
              </div>
            </Panel>
          </div>
        </div>
      </section>

      {/* Services Status */}
      <section className="border-b border-border bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Services</h2>
            <div className="space-y-4">
              {services.map((service) => (
                <Panel key={service.name} variant="default">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className={`h-3 w-3 rounded-full ${getStatusColor(service.status)}`}
                        aria-label={`Status: ${service.status}`}
                      />
                      <div>
                        <h3 className="font-semibold">{service.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          Uptime: {service.uptime} • Latency: {service.latency}
                        </p>
                      </div>
                    </div>
                    <Chip
                      variant={
                        service.status === 'operational' ? 'primary' : 'muted'
                      }
                      size="sm"
                    >
                      {service.status}
                    </Chip>
                  </div>
                </Panel>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Incidents */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Recent Incidents</h2>
            <div className="space-y-4">
              {incidents.map((incident, index) => (
                <Panel key={index} variant="default">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-xl font-semibold">
                        {incident.title}
                      </h3>
                      <Chip
                        variant={
                          incident.status === 'investigating'
                            ? 'primary'
                            : 'muted'
                        }
                        size="sm"
                      >
                        {incident.status}
                      </Chip>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {incident.description}
                    </p>
                    <time className="text-xs text-muted-foreground">
                      {incident.timestamp}
                    </time>
                  </div>
                </Panel>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Metrics Placeholder */}
      <section className="border-t border-border bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Performance Metrics</h2>
            <Panel variant="default">
              <div className="flex h-64 items-center justify-center">
                <p className="text-muted-foreground">
                  📊 Charts and graphs will be displayed here
                </p>
              </div>
            </Panel>
          </div>
        </div>
      </section>
    </div>
  );
}
