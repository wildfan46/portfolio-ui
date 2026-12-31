import React from 'react';
import Section from './Section';
import { useSiteData } from '../site/context';

const About: React.FC = () => {
    const { skillGroups } = useSiteData();
    return (
        <Section id="skills" eyebrow="Skills" title="What I work with">
            <div className="grid gap-8 md:grid-cols-3">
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
};

export default About;
