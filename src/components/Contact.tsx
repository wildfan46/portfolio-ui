import React, { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import Section from './Section';
import SocialLinks from './SocialLinks';

// Set VITE_API_URL to an empty string to turn the form off (e.g. for previews).
const API_URL: string = import.meta.env.VITE_API_URL ?? 'https://api.austinluing.com';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const Contact: React.FC = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<Status>('idle');
    const enabled = API_URL !== '';

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!enabled) return;
        setStatus('sending');
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, description: message }),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            setStatus('sent');
            setEmail('');
            setMessage('');
        } catch (err) {
            console.error('Contact form failed:', err);
            setStatus('error');
        }
    };

    return (
        <Section id="contact" eyebrow="Contact" title="Get in touch">
            <div className="grid gap-10 md:grid-cols-2">
                <div className="space-y-4 text-slate-400">
                    <p className="leading-relaxed">
                        Have a question, an idea or just want to say hi? Send a note and it lands straight in my
                        Todoist as a task to write back to you.
                    </p>
                    <SocialLinks />
                </div>

                {status === 'sent' ? (
                    <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-emerald-300">
                        <CheckCircle2 size={20} /> Thanks! I'll get back to you soon.
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <input
                            type="email"
                            required
                            placeholder="Your email"
                            aria-label="Your email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            className="w-full rounded-xl border border-slate-800 bg-[#12161e] p-3 text-sm text-slate-200 outline-none focus:border-sky-500"
                        />
                        <textarea
                            required
                            maxLength={150}
                            placeholder="Your message (150 characters max)"
                            aria-label="Your message"
                            value={message}
                            onChange={e => setMessage(e.target.value)}
                            className="h-32 w-full resize-none rounded-xl border border-slate-800 bg-[#12161e] p-3 text-sm text-slate-200 outline-none focus:border-sky-500"
                        />
                        <div className="flex items-center justify-between text-xs text-slate-500">
                            <span>{message.length}/150</span>
                            {status === 'error' && <span className="text-red-400">That didn't send. Please try again or email me.</span>}
                            {!enabled && <span>Form is off in this preview.</span>}
                        </div>
                        <button
                            disabled={!enabled || status === 'sending'}
                            className="flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <Send size={16} /> {status === 'sending' ? 'Sending…' : 'Send message'}
                        </button>
                    </form>
                )}
            </div>
        </Section>
    );
};

export default Contact;
