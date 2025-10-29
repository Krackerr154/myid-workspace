import React from 'react';
import Link from 'next/link';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-border bg-background py-12"
      role="contentinfo"
    >
      <div className="container mx-auto px-4">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Navigation
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/lab"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Lab
                </Link>
              </li>
              <li>
                <Link
                  href="/api"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  API
                </Link>
              </li>
              <li>
                <Link
                  href="/status"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Status
                </Link>
              </li>
              <li>
                <Link
                  href="/notes"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Notes
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              Connect
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Twitter
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@example.com"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-foreground">
              About
            </h3>
            <p className="text-sm text-muted-foreground">
              Personal workspace for building, experimenting, and sharing
              knowledge.
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} Your Domain. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
