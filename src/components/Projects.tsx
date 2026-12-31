import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import Section from './Section';
import { projects } from '../data/project';

const Projects: React.FC = () => (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
        <div className="grid gap-5 md:grid-cols-2">
            {projects.map(project => (
                <a
                    key={project.title}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col rounded-2xl border border-slate-800 bg-[#12161e] p-6 transition-all hover:-translate-y-0.5 hover:border-sky-500/50"
                >
                    <div className="flex items-start justify-between gap-4">
                        <h3 className="font-semibold text-white transition-colors group-hover:text-sky-400">{project.title}</h3>
                        <ArrowUpRight size={18} className="shrink-0 text-slate-600 transition-colors group-hover:text-sky-400" />
                    </div>
                    <span className="mt-2 w-fit rounded-full bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-slate-400">{project.type}</span>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                        {project.tech.map(t => (
                            <li key={t} className="rounded border border-sky-500/15 bg-sky-500/5 px-2 py-0.5 font-mono text-[10px] text-sky-300/90">{t}</li>
                        ))}
                    </ul>
                </a>
            ))}
        </div>
    </Section>
);

export default Projects;
