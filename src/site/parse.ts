import type { Experience, OffTheClockItem, Profile, Project, Role, SkillGroup } from '../types';
import type { SiteData } from './types';

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const isTextList = (v: unknown): v is string[] => Array.isArray(v) && v.every(isText);
// Only plain https links (and mailto for email), so a bad payload can't inject a javascript: URL.
const isHttps = (v: unknown): v is string => isText(v) && v.startsWith('https://');

const PROJECT_TYPES: readonly string[] = ['Full Stack', 'Backend', 'Automation', 'Front End'];

export function isProject(v: unknown): v is Project {
    return isObj(v)
        && isText(v.title)
        && isText(v.description)
        && isTextList(v.tech)
        && typeof v.type === 'string' && PROJECT_TYPES.includes(v.type)
        && (v.link === undefined || isHttps(v.link));
}

export function isRole(v: unknown): v is Role {
    return isObj(v)
        && isText(v.title)
        && typeof v.team === 'string'
        && isText(v.date)
        && isText(v.impact)
        && (v.highlights === undefined || isTextList(v.highlights))
        && isTextList(v.tags);
}

export function isExperience(v: unknown): v is Experience {
    return isObj(v)
        && isText(v.company)
        && isText(v.location)
        && Array.isArray(v.roles) && v.roles.length > 0 && v.roles.every(isRole);
}

export function isSkillGroup(v: unknown): v is SkillGroup {
    return isObj(v) && isText(v.label) && isTextList(v.skills);
}

export function isOffTheClockItem(v: unknown): v is OffTheClockItem {
    return isObj(v) && isText(v.title) && isText(v.description);
}

/** The fields of the profile the BFF may serve. The avatar always comes from the site. */
export type RemoteProfile = Omit<Profile, 'avatar' | 'avatarFallback'>;

export function isRemoteProfile(v: unknown): v is RemoteProfile {
    return isObj(v)
        && isText(v.name)
        && isText(v.location)
        && isText(v.summary)
        && isObj(v.links)
        && isHttps(v.links.github)
        && isHttps(v.links.linkedin)
        && isText(v.links.email) && v.links.email.startsWith('mailto:');
}

const listOf = <T,>(check: (v: unknown) => v is T) =>
    (v: unknown): v is T[] => Array.isArray(v) && v.length > 0 && v.every(check);

/** Each section the BFF can send: its key in the response, and how to check it. */
export const SECTIONS = {
    profile: { key: 'profile', check: isRemoteProfile },
    experiences: { key: 'experience', check: listOf(isExperience) },
    projects: { key: 'projects', check: listOf(isProject) },
    skillGroups: { key: 'skills', check: listOf(isSkillGroup) },
    offTheClock: { key: 'offTheClock', check: listOf(isOffTheClockItem) },
} as const;

export interface ParsedSite {
    data: SiteData;
    /** Sections taken from the BFF. */
    loaded: (keyof SiteData)[];
    /** Sections the BFF sent that didn't pass the checks, so the bundled copy stays. */
    rejected: (keyof SiteData)[];
}

/**
 * Lay the BFF's sections over the bundled content. A section that is missing
 * keeps the bundled copy quietly; one that is present but malformed keeps it too
 * and is reported in `rejected`.
 */
export function parseSiteContent(body: unknown, fallback: SiteData): ParsedSite {
    const data: SiteData = { ...fallback };
    const loaded: (keyof SiteData)[] = [];
    const rejected: (keyof SiteData)[] = [];
    if (!isObj(body)) return { data, loaded, rejected };

    for (const name of Object.keys(SECTIONS) as (keyof SiteData)[]) {
        const { key, check } = SECTIONS[name];
        if (!(key in body)) continue;
        const value = body[key];
        if (!check(value)) {
            rejected.push(name);
            continue;
        }
        if (name === 'profile') {
            const remote = value as RemoteProfile;
            data.profile = { ...fallback.profile, name: remote.name, location: remote.location, summary: remote.summary, links: { ...remote.links } };
        } else {
            (data as unknown as Obj)[name] = value;
        }
        loaded.push(name);
    }
    return { data, loaded, rejected };
}
