import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import OffTheClock from './components/OffTheClock';
import EasterEgg from './components/EasterEgg';
import SiteDataProvider from './site/SiteDataProvider';
import { useSiteData } from './site/context';

const Footer: React.FC = () => {
    const { profile } = useSiteData();
    return (
        <footer className="border-t border-line py-8 text-center font-mono text-xs text-subtle">
            © {new Date().getFullYear()} {profile.name}
        </footer>
    );
};

const App: React.FC = () => (
    <SiteDataProvider>
        <Nav />
        <main className="mx-auto max-w-5xl px-6">
            <Hero />
            <Experience />
            <Projects />
            <About />
            <OffTheClock />
            <Contact />
        </main>
        <Footer />
        <EasterEgg />
    </SiteDataProvider>
);

export default App;
