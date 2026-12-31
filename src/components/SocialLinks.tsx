import React from 'react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useSiteData } from '../site/context';

const SocialLinks: React.FC = () => {
    const { profile } = useSiteData();
    const links = [
        { href: profile.links.github, label: 'GitHub', icon: Github },
        { href: profile.links.linkedin, label: 'LinkedIn', icon: Linkedin },
        { href: profile.links.email, label: 'Email', icon: Mail },
    ];
    return (
        <div className="flex gap-3">
            {links.map(({ href, label, icon: Icon }) => (
                <a
                    key={label}
                    href={href}
                    aria-label={label}
                    title={label}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    className="rounded-lg border border-line bg-card p-2.5 text-muted transition-all hover:border-sage hover:text-sage"
                >
                    <Icon size={18} />
                </a>
            ))}
        </div>
    );
};

export default SocialLinks;
