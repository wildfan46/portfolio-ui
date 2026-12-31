import React from 'react';
import Section from './Section';
import { principles } from '../data/principles';
import { skillGroups } from '../data/skills';

const About: React.FC = () => (
    <Section id="about" eyebrow="About" title="How I like to build">
        <div className="grid gap-4 sm:grid-cols-2">
            {principles.map(p => (
                <div key={p.title} className="rounded-2xl border border-line bg-card p-6">
                    <div className="flex items-center gap-3">
                        <span className="rounded-lg border border-line bg-paper p-2">{p.icon}</span>
                        <h3 className="font-semibold text-ink">{p.title}</h3>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                </div>
            ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
            {skillGroups.map(g => (
                <div key={g.label}>
                    <h3 className="font-mono text-xs uppercase tracking-widest text-subtle">{g.label}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                        {g.skills.map(s => (
                            <li key={s} className="rounded-md border border-line bg-card px-2.5 py-1 font-mono text-xs text-ink/80">
                                {s}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
    </Section>
);

export default About;
