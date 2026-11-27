import { useEffect, useState } from 'react';
import { MenuIcon, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { content } from '@/content';

const navLinks = [
  { name: 'Impact', href: '#impact' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300 py-4 px-4 md:px-12',
        isScrolled || open ? 'bg-background/85 backdrop-blur-lg shadow-md' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="#home" className="text-2xl font-bold text-gradient">MK</a>

        <nav className="hidden md:flex items-center gap-8" aria-label="Main">
          {navLinks.map((l) => (
            <a key={l.name} href={l.href} className="text-foreground/80 hover:text-foreground transition-colors">
              {l.name}
            </a>
          ))}
          <Button asChild className="bg-primary/90 hover:bg-primary text-white">
            <a href={content.links.resume} target="_blank" rel="noopener noreferrer">Resume</a>
          </Button>
        </nav>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <MenuIcon />}
        </Button>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col gap-2 pt-4 pb-2 max-w-7xl mx-auto" aria-label="Mobile">
          {navLinks.map((l) => (
            <a key={l.name} href={l.href} className="py-2 text-foreground/80" onClick={() => setOpen(false)}>
              {l.name}
            </a>
          ))}
          <Button asChild className="bg-primary/90 hover:bg-primary text-white w-full">
            <a href={content.links.resume} target="_blank" rel="noopener noreferrer">Resume</a>
          </Button>
        </nav>
      )}
    </header>
  );
};

export default Header;
