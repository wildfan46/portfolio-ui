import React from 'react';
import Section from './Section';
import { useSiteData } from '../site/context';

const Experience: React.FC = () => {
    const { experiences } = useSiteData();
    return (
        <Section id="experience" eyebrow="Experience" title="Where I've worked">
            <ol className="space-y-12">
                {experiences.map(group => (
                    <li key={group.company} className="grid gap-4 md:grid-cols-[200px_1fr]">
                        <div>
                            <h3 className="font-display text-xl font-semibold text-ink">{group.company}</h3>
                            <p className="font-mono text-xs text-subtle">{group.location}</p>
                        </div>
                        <ol className="relative space-y-8 border-l border-line pl-6">
                            {group.roles.map(role => (
                                <li key={`${role.title}-${role.date}`} className="relative">
                                    <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-sage bg-paper" />
                                    <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                                        <h4 className="font-semibold text-ink">{role.title}</h4>
                                        <span className="font-mono text-xs text-subtle">{role.date}</span>
                                    </div>
                                    {role.team && <p className="text-sm text-sage">{role.team}</p>}
                                    <p className="mt-2 text-sm leading-relaxed text-muted">{role.impact}</p>
                                    {role.highlights && role.highlights.length > 0 && (
                                        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted marker:text-mist">
                                            {role.highlights.map(h => <li key={h}>{h}</li>)}
                                        </ul>
                                    )}
                                    <ul className="mt-3 flex flex-wrap gap-2">
                                        {role.tags.map(t => (
                                            <li key={t} className="rounded bg-wash px-2 py-0.5 font-mono text-[10px] text-ink/80">{t}</li>
                                        ))}
                                    </ul>
                                </li>
                            ))}
                        </ol>
                    </li>
                ))}
            </ol>
        </Section>
    );
};

export default Experience;
