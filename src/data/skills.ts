export interface SkillGroup {
    label: string;
    skills: string[];
}

export const skillGroups: SkillGroup[] = [
    { label: "Backend & Data", skills: ["Python", "Java", "Go", "Spring Boot", "REST APIs", "SQL", "DynamoDB"] },
    { label: "Frontend", skills: ["React", "TypeScript", "Angular", "Tailwind CSS", "Vite"] },
    { label: "Cloud & Delivery", skills: ["AWS", "Lambda", "Fargate", "Docker", "CI/CD", "Agile"] },
];
