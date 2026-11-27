import { useState } from 'react';
import { Copy, Check, Mail, Linkedin, Github, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { content } from '@/content';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(content.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked; the mailto link still works */ }
  };

  const links = [
    { name: 'LinkedIn', href: content.links.linkedin, icon: Linkedin },
    { name: 'GitHub', href: content.links.github, icon: Github },
    { name: 'Resume', href: content.links.resume, icon: FileText },
  ];

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4 md:px-12 max-w-3xl text-center">
        <h2 className="text-4xl font-bold text-gradient mb-4">Get in touch</h2>
        <p className="text-lg text-foreground/75">
          Open to {content.openTo}. {content.location}, {content.relocation.toLowerCase()}.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild className="bg-primary hover:bg-primary/90 text-white px-6 py-6 text-lg">
            <a href={`mailto:${content.email}`}><Mail className="mr-2 h-5 w-5" />{content.email}</a>
          </Button>
          <Button variant="outline" className="border-white/20 px-6 py-6 text-lg" onClick={copy}>
            {copied ? <Check className="mr-2 h-5 w-5" /> : <Copy className="mr-2 h-5 w-5" />}
            {copied ? 'Copied' : 'Copy email'}
          </Button>
        </div>
        <div className="mt-8 flex justify-center gap-4">
          {links.map(({ name, href, icon: Icon }) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer" aria-label={name}
               className="flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 py-2 hover:bg-primary/20 transition-colors">
              <Icon className="h-4 w-4" /> {name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Contact;
