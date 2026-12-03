import type { PageId, TransitionType } from '../types/portfolio';

interface FooterProps {
  onNavigate: (page: PageId, transition?: TransitionType) => void;
}

const FOOTER_TAGS = ['React Native', 'React', 'TypeScript', 'Python', 'FastAPI', 'Kotlin'];

export function Footer({ onNavigate }: FooterProps) {
  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    onNavigate('contact', 'none');
  };

  return (
    <footer className="w-full bg-surface-container-lowest border-t border-surface-container-highest/60 py-space-xl">
      <div className="max-w-7xl mx-auto px-gutter">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-space-lg pb-space-lg border-b border-surface-container-high">
          <div className="space-y-space-xs">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-secondary"></span>
              <span className="font-code-sm text-code-sm text-on-surface">
                All systems operational
              </span>
            </div>
            <p className="font-code-sm text-code-sm text-outline">
              Based in Noida, IN · Remote Worldwide
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {FOOTER_TAGS.map((tag) => (
              <span
                key={tag}
                className="font-code-sm text-code-sm px-2.5 py-1 rounded-full bg-surface-container-low border border-surface-container-highest/60 text-on-surface-variant"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="pt-space-lg flex flex-col sm:flex-row items-center justify-between gap-space-md">
          <p className="font-body-sm text-body-sm text-outline">
            © 2025 Aditya Kumar. Architected with precision and disciplined craft.
          </p>
          <div className="flex items-center gap-space-md">
            <a
              href="https://github.com/aditya-kumar96"
              target="_blank"
              rel="noreferrer"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/adityakumar-react-native/"
              target="_blank"
              rel="noreferrer"
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="#contact"
              data-path="contact"
              onClick={handleContactClick}
              className="font-label-sm text-label-sm text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
