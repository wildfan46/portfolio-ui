import { useEffect, useState } from 'react';
import { API_URL } from '../config';
import { projects as bundledProjects } from '../data/project';
import type { Project } from '../types';

const PROJECT_TYPES: readonly string[] = ['Full Stack', 'Backend', 'Automation', 'Front End'];

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

export function isProject(value: unknown): value is Project {
    if (typeof value !== 'object' || value === null) return false;
    const p = value as Record<string, unknown>;
    return isText(p.title)
        && isText(p.description)
        && Array.isArray(p.tech) && p.tech.every(isText)
        && typeof p.type === 'string' && PROJECT_TYPES.includes(p.type)
        // Only plain https links, so a bad payload can't inject a javascript: URL.
        && (p.link === undefined || (isText(p.link) && p.link.startsWith('https://')));
}

/** The project list from a BFF response, or null if the response isn't usable. */
export function parseProjects(body: unknown): Project[] | null {
    if (typeof body !== 'object' || body === null) return null;
    const list = (body as { projects?: unknown }).projects;
    if (!Array.isArray(list) || list.length === 0 || !list.every(isProject)) return null;
    return list;
}

/**
 * Project cards come from the BFF (GET /?view=projects). The bundled list in
 * data/project.tsx shows first and stays if the call fails or returns bad data.
 */
export function useProjects(): Project[] {
    const [projects, setProjects] = useState<Project[]>(bundledProjects);

    useEffect(() => {
        if (API_URL === '') return;
        const controller = new AbortController();

        fetch(`${API_URL}?view=projects`, { signal: controller.signal })
            .then(res => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json() as Promise<unknown>;
            })
            .then(body => {
                const list = parseProjects(body);
                if (!list) throw new Error('unexpected response shape');
                setProjects(list);
            })
            .catch((err: unknown) => {
                if (controller.signal.aborted) return;
                console.warn('Showing bundled projects, BFF call failed:', err);
            });

        return () => controller.abort();
    }, []);

    return projects;
}
