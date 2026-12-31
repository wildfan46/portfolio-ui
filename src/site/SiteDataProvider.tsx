import React, { useEffect, useState } from 'react';
import { API_URL } from '../config';
import { bundledSite } from './bundled';
import { SiteDataContext } from './context';
import { parseSiteContent } from './parse';
import type { SiteData } from './types';

export const SITE_VIEW = 'site';

/**
 * Asks the BFF for the site's content once (GET {API_URL}?view=site) and swaps in
 * each section it returns. Bundled content shows first and stays for any section
 * the BFF leaves out, sends malformed, or when the call fails.
 */
const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [data, setData] = useState<SiteData>(bundledSite);

    useEffect(() => {
        if (API_URL === '') return;
        const controller = new AbortController();

        fetch(`${API_URL}?view=${SITE_VIEW}`, { signal: controller.signal })
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json() as Promise<unknown>;
            })
            .then(body => {
                const { data: next, loaded, rejected } = parseSiteContent(body, bundledSite);
                if (rejected.length > 0) console.warn('Kept bundled content for malformed sections:', rejected);
                if (loaded.length > 0) setData(next);
            })
            .catch((err: unknown) => {
                if (controller.signal.aborted) return;
                console.warn('Showing bundled content, BFF call failed:', err);
            });

        return () => controller.abort();
    }, []);

    return <SiteDataContext.Provider value={data}>{children}</SiteDataContext.Provider>;
};

export default SiteDataProvider;
