import React, { useEffect, useState } from 'react';

const SEQUENCE = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

let greeted = false;

const EasterEgg: React.FC = () => {
    const [found, setFound] = useState(false);

    useEffect(() => {
        if (!greeted) {
            greeted = true;
            console.log(
                '%cHey there, fellow dev.',
                'font: 600 16px Georgia, serif; color: #a3aeab;',
            );
            console.log('Curious how this works? The source is at https://github.com/wildfan46/portfolio-ui');
            console.log('Psst: try the Konami code on the page.');
        }

        let pos = 0;
        const onKey = (e: KeyboardEvent) => {
            const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
            pos = key === SEQUENCE[pos] ? pos + 1 : key === SEQUENCE[0] ? 1 : 0;
            if (pos === SEQUENCE.length) {
                pos = 0;
                setFound(true);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, []);

    useEffect(() => {
        if (!found) return;
        const t = window.setTimeout(() => setFound(false), 6000);
        return () => window.clearTimeout(t);
    }, [found]);

    if (!found) return null;

    return (
        <div role="status" className="fixed bottom-6 left-1/2 z-50 w-[min(90vw,24rem)] -translate-x-1/2 rounded-2xl border border-mist bg-card p-5 text-center shadow-2xl">
            <p className="font-display text-lg font-semibold text-ink">Achievement unlocked</p>
            <p className="mt-1 text-sm text-muted">You found the secret. Now go touch grass, or at least let a Lambda tell you when to mow it.</p>
        </div>
    );
};

export default EasterEgg;
