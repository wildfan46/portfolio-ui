import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Section from './Section';
import { useProjects } from '../hooks/useProjects';

const Projects: React.FC = () => {
    const projects = useProjects();
    return (
        <Section id="projects" eyebrow="Projects" title="Things I've built">
            <div className="grid gap-5 md:grid-cols-2">
                {projects.map(project => (
                    <a
                        key={project.title}
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col rounded-2xl border border-line bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-sage"
                    >
                        <div className="flex items-start justify-between gap-4">
                            <h3 className="font-semibold text-ink transition-colors group-hover:text-sage">{project.title}</h3>
                            <ArrowUpRight size={18} className="shrink-0 text-subtle transition-colors group-hover:text-sage" />
                        </div>
                        <span className="mt-2 w-fit rounded-full bg-wash px-2 py-0.5 font-mono text-[10px] text-muted">{project.type}</span>
                        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
                        <ul className="mt-5 flex flex-wrap gap-2">
                            {project.tech.map(t => (
                                <li key={t} className="rounded border border-line bg-wash px-2 py-0.5 font-mono text-[10px] text-sage-dark">{t}</li>
                            ))}
                        </ul>
                    </a>
                ))}
            </div>
        </Section>
    );
};

export default Projects;
