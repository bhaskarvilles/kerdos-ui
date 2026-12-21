import { siteConfig } from '@/config/site'

export function SiteFooter() {
  return (
    <footer className="border-t py-6">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-4 text-sm text-muted-foreground md:flex-row md:px-6">
        <p>
          <span className="font-medium text-foreground">κέρδος</span> is ancient Greek for
          &ldquo;advantage&rdquo;. Because your team deserves one.
        </p>
        <p>
          Built by{' '}
          <a
            href="https://github.com/bhaskarvilles"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4"
          >
            Bhaskar
          </a>
          . Source on{' '}
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline underline-offset-4"
          >
            GitHub
          </a>
          .
        </p>
      </div>
    </footer>
  )
}
