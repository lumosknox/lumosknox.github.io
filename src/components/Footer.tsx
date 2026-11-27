import { content } from '@/content';

const Footer = () => (
  <footer className="border-t border-white/10 py-8">
    <div className="container mx-auto px-4 md:px-12 flex flex-col sm:flex-row justify-between gap-2 text-sm text-foreground/50">
      <p>© {new Date().getFullYear()} {content.name}</p>
      <p>{content.location} · {content.email}</p>
    </div>
  </footer>
);

export default Footer;
