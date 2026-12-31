import React from 'react';
import Section from './Section';
import { useSiteData } from '../site/context';

const OffTheClock: React.FC = () => {
    const { offTheClock } = useSiteData();
    return (
        <Section id="off-the-clock" eyebrow="Off the clock" title="When I'm not coding">
            <div className="grid gap-5 md:grid-cols-3">
                {offTheClock.map(item => (
                    <div key={item.title} className="rounded-2xl border border-line bg-card p-6">
                        <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default OffTheClock;
