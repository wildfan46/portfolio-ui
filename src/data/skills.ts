export interface SkillGroup {
    label: string;
    skills: string[];
}

export const skillGroups: SkillGroup[] = [
    { label: "Backend & Data", skills: ["Java", "Spring Boot", "JUnit", "Python", "Go", "REST APIs", "SQL", "DynamoDB"] },
    { label: "Frontend", skills: ["React", "TypeScript", "Angular", "Tailwind CSS", "Vite"] },
    { label: "Cloud & Delivery", skills: ["AWS", "ECS", "Lambda", "Fargate", "Docker", "CI/CD", "Agile"] },
];
