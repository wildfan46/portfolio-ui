import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { experiences } from '../data/experience';
import SocialLinks from './SocialLinks';

const current = experiences[0];
const currentRole = current?.roles[0];

const Hero: React.FC = () => (
    <section id="top" className="flex flex-col-reverse items-start gap-10 py-16 md:flex-row md:items-center md:justify-between md:py-28">
        <div className="max-w-xl">
            <p className="font-mono text-sm text-sky-400">Hi, I'm</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-white md:text-6xl">{profile.name}</h1>
            {currentRole && (
                <p className="mt-4 text-lg text-slate-300 md:text-xl">
                    {currentRole.title} <span className="text-slate-500">at</span> {current.company}
                </p>
            )}
            <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-slate-500">
                <MapPin size={14} /> {profile.location}
            </p>
            <p className="mt-6 leading-relaxed text-slate-400">{profile.summary}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                >
                    See my work <ArrowRight size={16} />
                </a>
                <a
                    href="#contact"
                    className="rounded-xl border border-slate-700 px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500"
                >
                    Get in touch
                </a>
                <SocialLinks />
            </div>
        </div>

        <div className="shrink-0 rounded-3xl bg-gradient-to-br from-sky-500 to-cyan-300 p-1">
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

export default Hero;
