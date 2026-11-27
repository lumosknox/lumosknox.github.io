import { motion } from 'framer-motion';
import { content } from '@/content';

const Impact = () => (
  <section id="impact" className="py-20">
    <div className="container mx-auto px-4 md:px-12">
      <h2 className="text-4xl font-bold text-gradient mb-10 text-center">Impact</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {content.metrics.map((m, i) => (
          <motion.div
            key={m.value + m.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="glass-card rounded-xl p-6"
          >
            <div className="text-4xl font-bold text-gradient">{m.value}</div>
            <p className="mt-2 text-foreground/70">{m.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Impact;
