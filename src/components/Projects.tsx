import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import { content } from '@/content';

const Projects = () => (
  <section id="projects" className="py-20">
    <div className="container mx-auto px-4 md:px-12">
      <h2 className="text-4xl font-bold text-gradient mb-12 text-center">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {content.projects.map((p, i) => (
          <motion.article
            key={p.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass-card rounded-xl p-6 flex flex-col"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-bold">{p.name}</h3>
              <span className="shrink-0 rounded-full border border-white/15 px-2.5 py-0.5 text-xs text-foreground/60">{p.status}</span>
            </div>
            <p className="mt-2 text-foreground/80">{p.summary}</p>
            <ul className="mt-3 space-y-1.5 text-sm text-foreground/60 list-disc pl-5">
              {p.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
            <div className="mt-auto pt-4 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <Badge key={t} variant="outline" className="border-white/20 text-foreground/70">{t}</Badge>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default Projects;
