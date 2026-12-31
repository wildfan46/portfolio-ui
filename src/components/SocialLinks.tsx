import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';

const links = [
    { href: profile.links.github, label: 'GitHub', icon: Github },
    { href: profile.links.linkedin, label: 'LinkedIn', icon: Linkedin },
    { href: profile.links.email, label: 'Email', icon: Mail },
];

const SocialLinks: React.FC = () => (
    <div className="flex gap-3">
        {links.map(({ href, label, icon: Icon }) => (
            <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="rounded-lg border border-slate-800 bg-[#12161e] p-2.5 text-slate-400 transition-all hover:border-sky-500/50 hover:text-sky-400"
            >
                <Icon size={18} />
            </a>
        ))}
    </div>
);

export default SocialLinks;
