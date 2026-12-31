import React from 'react';
import { useSiteData } from '../site/context';

const items = [
    { href: '#experience', label: 'Experience' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#contact', label: 'Contact' },
];

const Nav: React.FC = () => {
    const { profile } = useSiteData();
    return (
        <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
            <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
                <a href="#top" aria-label={`${profile.name}, back to top`} className="rounded-full transition-opacity hover:opacity-80">
                    <img src={`${import.meta.env.BASE_URL}logo-128.png`} alt={`${profile.name} logo`} width={44} height={44} className="h-11 w-11" />
                </a>
                <ul className="flex gap-5 text-sm text-muted">
                    {items.map(i => (
                        <li key={i.href} className={i.href === '#skills' ? 'hidden sm:block' : ''}>
                            <a href={i.href} className="hover:text-ink transition-colors">{i.label}</a>
                        </li>
                    ))}
                </ul>
            </nav>
        </header>
    );
};

export default Nav;
