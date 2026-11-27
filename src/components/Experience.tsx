import { content } from '@/content';

const Experience = () => (
  <section id="experience" className="py-20 bg-secondary/20">
    <div className="container mx-auto px-4 md:px-12 max-w-4xl">
      <h2 className="text-4xl font-bold text-gradient mb-12 text-center">Experience</h2>
      <ol className="relative border-l border-white/10 ml-3">
        {content.experience.map((job) => (
          <li key={job.role + job.dates} className="mb-12 ml-8">
            <span className="absolute -left-[7px] mt-2 h-3.5 w-3.5 rounded-full bg-primary ring-4 ring-background" />
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <h3 className="text-xl font-semibold">{job.role}</h3>
              <span className="text-sm text-foreground/50">{job.dates}</span>
            </div>
            <p className="text-primary/90 font-medium">{job.org}</p>
            <ul className="mt-3 space-y-2 text-foreground/70 list-disc pl-5">
              {job.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Experience;
