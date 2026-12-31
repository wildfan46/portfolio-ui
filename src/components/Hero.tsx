import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { useSiteData } from '../site/context';
import SocialLinks from './SocialLinks';

const Hero: React.FC = () => {
    const { profile, experiences } = useSiteData();
    const current = experiences[0];
    const currentRole = current?.roles[0];
    return (
        <section id="top" className="flex flex-col-reverse items-start gap-10 py-16 md:flex-row md:items-center md:justify-between md:py-28">
            <div className="max-w-xl">
                <p className="text-xs uppercase tracking-[0.3em] text-sage">Hello, I'm</p>
                <h1 className="mt-2 font-display text-5xl font-semibold tracking-tight text-ink md:text-7xl">{profile.name}</h1>
                {currentRole && (
                    <p className="mt-4 text-lg text-ink/80 md:text-xl">
                        {currentRole.title} <span className="text-subtle">at</span> {current.company}
                    </p>
                )}
                <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-subtle">
                    <MapPin size={14} /> {profile.location}
                </p>
                <p className="mt-6 leading-relaxed text-muted">{profile.summary}</p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-2 rounded-xl bg-sage px-5 py-2.5 text-sm font-semibold text-paper transition-colors hover:bg-sage-dark"
                    >
                        See my work <ArrowRight size={16} />
                    </a>
                    <a
                        href="#contact"
                        className="rounded-xl border border-mist px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-sage"
                    >
                        Get in touch
                    </a>
                    <SocialLinks />
                </div>
            </div>

            <div className="shrink-0 rounded-3xl bg-gradient-to-br from-sage to-mist p-1">
                <picture>
                    <source srcSet={profile.avatar} type="image/webp" />
                    <img
                        src={profile.avatarFallback}
                        alt={`Photo of ${profile.name}`}
                        width={256}
                        height={256}
                        className="h-40 w-40 rounded-[1.3rem] object-cover md:h-64 md:w-64"
                    />
                </picture>
            </div>
        </section>
    );
};

export default Hero;
