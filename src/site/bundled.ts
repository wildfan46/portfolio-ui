import { experiences } from '../data/experience';
import { offTheClock } from '../data/offTheClock';
import { profile } from '../data/profile';
import { projects } from '../data/project';
import { skillGroups } from '../data/skills';
import type { SiteData } from './types';

/** The content built into the site, used until (and unless) the BFF answers. */
export const bundledSite: SiteData = { profile, experiences, projects, skillGroups, offTheClock };
