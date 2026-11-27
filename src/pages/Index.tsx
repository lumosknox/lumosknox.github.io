import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Impact from '@/components/Impact';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import About from '@/components/About';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => (
  <div className="min-h-screen bg-background text-foreground">
    <Header />
    <main>
      <Hero />
      <Impact />
      <Experience />
      <Projects />
      <About />
      <Contact />
    </main>
    <Footer />
  </div>
);

export default Index;
