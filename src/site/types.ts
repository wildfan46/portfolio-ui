import type { Experience, OffTheClockItem, Profile, Project, SkillGroup } from '../types';

export interface SiteData {
    profile: Profile;
    experiences: Experience[];
    projects: Project[];
    skillGroups: SkillGroup[];
    offTheClock: OffTheClockItem[];
}
