import React from 'react';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';
import { profile } from './data/profile';

const App: React.FC = () => (
    <>
        <Nav />
        <main className="mx-auto max-w-5xl px-6">
            <Hero />
            <About />
            <Projects />
            <Experience />
            <Contact />
        </main>
        <footer className="border-t border-slate-800/60 py-8 text-center font-mono text-xs text-slate-600">
            © {new Date().getFullYear()} {profile.name}
        </footer>
    </>
);

export default App;
