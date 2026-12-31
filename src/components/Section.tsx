import React from 'react';

interface SectionProps {
    id: string;
    eyebrow: string;
    title: string;
    children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, eyebrow, title, children }) => (
    <section id={id} className="scroll-mt-24 py-16 md:py-24 border-t border-line">
        <p className="text-xs uppercase tracking-[0.3em] text-sage">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl md:text-4xl font-semibold tracking-tight text-ink">{title}</h2>
        <div className="mt-10">{children}</div>
    </section>
);

export default Section;
