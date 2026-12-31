import type { Experience } from "../types";

export const experiences: Experience[] = [
    {
        company: "Morgan Stanley",
        location: "Minneapolis, MN",
        roles: [
            {
                title: "Senior Software Engineer",
                team: "Parametric Portfolio Management",
                date: "2026 - Present",
                impact: "Build and maintain trading software used by portfolio managers at Parametric, running on AWS ECS services built with Spring Boot and Java.",
                tags: [
                    "Java",
                    "Spring Boot",
                    "AWS",
                    "ECS",
                    "Agile"
                ]
            }
        ]
    },
    {
        company: "Capital One",
        location: "Remote",
        roles: [
            {
                title: "Software Engineer",
                team: "Expense Management",
                date: "2025 - 2026",
                impact: "Modernized and maintained a full stack application used by 1000+ customers weekly to manage their business expenses",
                tags: [
                    "Python",
                    "Angular",
                    "TypeScript",
                    "AWS",
                    "Agile"
                ]
            },
            {
                title: "Software Engineer",
                team: "Business Insights",
                date: "2024 - 2025",
                impact: "Architected a net new project to deliver insights to business banking customers",
                tags: [
                    "Python",
                    "Angular",
                    "TypeScript",
                    "AWS",
                    "Agile"
                ]
            },
            {
                title: "Software Engineer",
                team: "Payments as a Service",
                date: "2022 - 2024",
                impact: "Developed and maintained backend services for B2B buyer/supplier information management",
                tags: [
                    "Python",
                    "AWS",
                    "Agile"
                ]
            }
        ]
    },
    {
        company: "SPS Commerce",
        location: "Minneapolis, MN",
        roles: [
            {
                title: "Software Engineer",
                team: "Workflow",
                date: "2020 - 2022",
                impact: "Completed multi-year migration \"to the cloud\", revamped integration testing suite to offer better developer confidence on releases",
                tags: [
                    "Java",
                    "Spring Boot",
                    "JUnit",
                    "React",
                    "TypeScript",
                    "AWS",
                    "Agile"
                ]
            },
            {
                title: "Scrum Master",
                team: "Workflow",
                date: "2022",
                impact: "Took ownership of Agile ceremonies, and coordinated cross team dependencies to meet changing business needs.",
                tags: [
                    "Agile"
                ]
            },
            {
                title: "Associate Software Engineer II",
                team: "Workflow",
                date: "2019 - 2020",
                impact: "Contributed to a long running migration from a legacy XML product to a modern microservices architecture",
                tags: [
                    "AWS",
                    "Java",
                    "Spring Boot",
                    "Agile"
                ]
            }
        ]
    },
    {
        company: "Menards",
        location: "Eau Claire, WI",
        roles: [
            {
                title: "Developer I",
                team:  "Design-It and Desktop Systems",
                date: "2018 - 2019",
                impact: "Contributed to the migration of a legacy desktop estimation services into a modern web based application",
                tags: [
                    "Angular",
                    "TypeScript",
                    "Java",
                    "Spring Boot",
                    "Agile"
                ]
            }
        ]
    }
];
