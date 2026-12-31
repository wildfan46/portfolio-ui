import React from 'react';
import { profile } from '../data/profile';

const items = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#experience', label: 'Experience' },
    { href: '#contact', label: 'Contact' },
];

const Nav: React.FC = () => (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
            <a href="#top" className="font-mono text-sm font-semibold text-ink hover:text-sage transition-colors">
                {profile.name.split(' ').map(p => p[0]).join('')}
                <span className="text-sage">.</span>
            </a>
            <ul className="flex gap-5 text-sm text-muted">
                {items.map(i => (
                    <li key={i.href} className={i.href === '#about' ? 'hidden sm:block' : ''}>
                        <a href={i.href} className="hover:text-ink transition-colors">{i.label}</a>
                    </li>
                ))}
            </ul>
        </nav>
    </header>
);

export default Nav;
