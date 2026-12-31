import React from 'react';

interface SectionProps {
    id: string;
    eyebrow: string;
    title: string;
    children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, eyebrow, title, children }) => (
    <section id={id} className="scroll-mt-24 py-16 md:py-24 border-t border-slate-800/60">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-sky-400">{eyebrow}</p>
        <h2 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight text-white">{title}</h2>
        <div className="mt-10">{children}</div>
    </section>
);

export default Section;
