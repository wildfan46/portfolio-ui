import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import OffTheClock from './components/OffTheClock';
import EasterEgg from './components/EasterEgg';
import { profile } from './data/profile';

const App: React.FC = () => (
    <>
        <Nav />
        <main className="mx-auto max-w-5xl px-6">
            <Hero />
            <Experience />
            <Projects />
            <About />
            <OffTheClock />
            <Contact />
        </main>
        <footer className="border-t border-line py-8 text-center font-mono text-xs text-subtle">
            © {new Date().getFullYear()} {profile.name}
        </footer>
        <EasterEgg />
    </>
);

export default App;
