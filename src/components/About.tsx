import { content } from '@/content';

const About = () => (
  <section id="about" className="py-20 bg-secondary/20">
    <div className="container mx-auto px-4 md:px-12 grid lg:grid-cols-2 gap-12">
      <div>
        <h2 className="text-4xl font-bold text-gradient mb-6">About</h2>
        <p className="text-lg text-foreground/75">{content.summary}</p>
        <h3 className="mt-10 text-xl font-semibold">Education</h3>
        <ul className="mt-3 space-y-2 text-foreground/70">
          {content.education.map((e) => (
            <li key={e.degree}><span className="text-foreground">{e.degree}</span> · {e.school} · {e.dates}</li>
          ))}
        </ul>
        <h3 className="mt-8 text-xl font-semibold">Recognition</h3>
        <ul className="mt-3 space-y-2 text-foreground/70 list-disc pl-5">
          {content.recognition.map((r) => <li key={r}>{r}</li>)}
        </ul>
      </div>
      <div>
        <h3 className="text-2xl font-semibold mb-6">Stack</h3>
        <div className="space-y-6">
          {content.skills.map((g) => (
            <div key={g.group}>
              <p className="text-sm uppercase tracking-wider text-foreground/50 mb-2">{g.group}</p>
              <div className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <span key={s} className="rounded-lg bg-white/5 border border-white/10 px-3 py-1 text-sm">{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default About;
