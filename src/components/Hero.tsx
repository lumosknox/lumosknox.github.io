import { motion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { content } from '@/content';

const Hero = () => (
  <section id="home" className="min-h-screen flex items-center relative hero-gradient overflow-hidden pt-24 pb-16">
    <div className="container mx-auto px-4 md:px-12 z-10 grid md:grid-cols-[1fr_auto] gap-12 items-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-sm text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" /> Open to {content.openTo}
        </span>
        <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">
          <span className="text-foreground">Hi, I'm </span>
          <span className="text-gradient">{content.name}</span>
        </h1>
        <p className="mt-4 text-2xl text-foreground/90 font-medium">{content.title}</p>
        <p className="mt-4 text-lg text-foreground/70 max-w-2xl">{content.tagline}</p>
        <p className="mt-3 flex items-center gap-2 text-foreground/60">
          <MapPin className="h-4 w-4" /> {content.location} · {content.relocation}
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button asChild className="bg-primary hover:bg-primary/90 text-white px-6 py-6 text-lg">
            <a href="#experience">See my work <ArrowRight className="ml-2 h-5 w-5" /></a>
          </Button>
          <Button asChild variant="outline" className="border-white/20 hover:bg-white/5 px-6 py-6 text-lg">
            <a href="#contact">Contact me</a>
          </Button>
        </div>
      </motion.div>
      <motion.img
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        src={content.photo}
        alt={content.name}
        width={300}
        height={400}
        className="w-56 md:w-72 rounded-3xl border border-white/10 shadow-2xl justify-self-center"
      />
    </div>
  </section>
);

export default Hero;
