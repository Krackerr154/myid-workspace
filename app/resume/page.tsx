import type { Metadata } from 'next';
import { Hero } from '@/components/Hero';
import { Panel } from '@/components/Panel';
import { Chip } from '@/components/Chip';
import { Button } from '@/components/Button';

export const metadata: Metadata = {
  title: 'Resume',
  description: 'Professional experience, skills, and background.',
};

export default function ResumePage() {
  const experience = [
    {
      title: 'Senior Software Engineer',
      company: 'Tech Company',
      period: '2022 - Present',
      description:
        'Leading development of scalable web applications and microservices architecture.',
      achievements: [
        'Architected and deployed high-availability system serving 1M+ users',
        'Reduced API response time by 60% through optimization',
        'Mentored junior developers and conducted code reviews',
      ],
    },
    {
      title: 'Full Stack Developer',
      company: 'Startup Inc',
      period: '2020 - 2022',
      description:
        'Built end-to-end features for SaaS platform using modern web technologies.',
      achievements: [
        'Developed real-time collaboration features using WebSocket',
        'Implemented CI/CD pipeline reducing deployment time by 80%',
        'Contributed to 3x growth in user base through feature development',
      ],
    },
    {
      title: 'Software Developer',
      company: 'Digital Agency',
      period: '2018 - 2020',
      description:
        'Created web applications and APIs for diverse client projects.',
      achievements: [
        'Delivered 15+ client projects on time and within budget',
        'Implemented responsive designs and accessibility features',
        'Established coding standards and best practices',
      ],
    },
  ];

  const skills = {
    'Languages': ['TypeScript', 'JavaScript', 'Python', 'Go', 'Rust'],
    'Frontend': ['React', 'Next.js', 'Tailwind CSS', 'Vue.js'],
    'Backend': ['Node.js', 'Express', 'FastAPI', 'PostgreSQL', 'Redis'],
    'DevOps': ['Docker', 'Kubernetes', 'AWS', 'Vercel', 'GitHub Actions'],
    'Tools': ['Git', 'VS Code', 'Linux', 'Caddy', 'Nginx'],
  };

  const education = [
    {
      degree: 'Bachelor of Science in Computer Science',
      institution: 'University Name',
      period: '2014 - 2018',
      honors: 'Cum Laude',
    },
  ];

  return (
    <div className="flex flex-col">
      <Hero
        title="Resume"
        subtitle="Professional experience and technical expertise"
        kicker="Career Profile"
      />

      {/* Summary Section */}
      <section className="border-b border-border bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <Panel variant="accent">
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Professional Summary</h2>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Full-stack software engineer with 6+ years of experience
                  building scalable web applications and distributed systems.
                  Passionate about clean code, performance optimization, and
                  developer experience. Experienced in leading technical
                  projects and mentoring development teams.
                </p>
                <div className="flex flex-wrap gap-3 pt-4">
                  <Button variant="default">Download PDF</Button>
                  <Button variant="outline">Contact</Button>
                </div>
              </div>
            </Panel>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="border-b border-border bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Work Experience</h2>
            <div className="space-y-8">
              {experience.map((job, index) => (
                <Panel key={index} variant="default">
                  <div className="space-y-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <h3 className="text-xl font-semibold">{job.title}</h3>
                        <p className="text-primary">{job.company}</p>
                      </div>
                      <Chip variant="muted" size="sm">
                        {job.period}
                      </Chip>
                    </div>
                    <p className="text-muted-foreground">{job.description}</p>
                    <ul className="space-y-2 pl-4">
                      {job.achievements.map((achievement, i) => (
                        <li
                          key={i}
                          className="text-sm text-muted-foreground before:mr-2 before:content-['▸']"
                        >
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Panel>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="border-b border-border bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Technical Skills</h2>
            <div className="grid gap-6 sm:grid-cols-2">
              {Object.entries(skills).map(([category, items]) => (
                <Panel key={category} variant="default">
                  <div className="space-y-3">
                    <h3 className="font-semibold text-primary">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {items.map((skill) => (
                        <Chip key={skill} variant="default" size="sm">
                          {skill}
                        </Chip>
                      ))}
                    </div>
                  </div>
                </Panel>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="bg-background py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl">
            <h2 className="mb-8 text-3xl font-bold">Education</h2>
            {education.map((edu, index) => (
              <Panel key={index} variant="default">
                <div className="space-y-2">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">{edu.degree}</h3>
                      <p className="text-primary">{edu.institution}</p>
                    </div>
                    <Chip variant="muted" size="sm">
                      {edu.period}
                    </Chip>
                  </div>
                  {edu.honors && (
                    <p className="text-sm text-muted-foreground">
                      Graduated {edu.honors}
                    </p>
                  )}
                </div>
              </Panel>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
