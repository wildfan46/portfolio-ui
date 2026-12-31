export interface Project {
    title: string;
    description: string;
    tech: string[];
    link?: string;
    type: 'Full Stack' | 'Backend' | 'Automation' | 'Front End';

}

export interface Profile {
    name: string;
    location: string;
    summary: string;
    links: {
        github: string;
        linkedin: string;
        email: string;
    };
    avatar: string;
    avatarFallback: string;
}

export interface SkillGroup {
    label: string;
    skills: string[];
}

export interface OffTheClockItem {
    title: string;
    description: string;
}

export interface Experience {
    company: string;
    location: string;
    roles: Role[];
}

export interface Role {
    title: string;
    team: string;
    date: string;
    impact: string;
    highlights?: string[];
    tags: string[];
}
