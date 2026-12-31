import type { Project } from '../types';

export const projects: Project[] = [
    {
        title: "Fantasy Football Assistant",
        description: "A Go backend and a scheduled Java Lambda that watch my fantasy football leagues and suggest roster moves. It serves a small UI and a Chrome extension, and drops reminders into my Todoist.",
        tech: ["Go", "Java", "AWS Lambda", "Chrome Extension", "Todoist"],
        type: "Full Stack",
        link: "https://github.com/wildfan46/ff-assistant"
    },
    {
        title: "Weather-Driven Task Automator",
        description: "AWS Lambda function that interfaces with Pirate Weather (API) to inject conditional chores into Todoist based on local weather forecasts and certain logic.",
        tech: ["Python", "AWS Lambda", "REST API", "Todoist"],
        type: "Automation",
        link: "https://github.com/wildfan46/task-checker"
    },
    {
        title: "Portfolio Website",
        description: "This site. A single-page React and TypeScript app styled with Tailwind, built with Vite and deployed to Fly.io from GitHub Actions.",
        tech: ["React", "TypeScript", "Tailwind CSS", "Vite", "Fly.io"],
        type: "Front End",
        link: "https://github.com/wildfan46/portfolio-ui"
    },
    {
        title: "Portfolio Website BFF",
        description: "A RESTful API built with Python and Lambda, designed to manage data and API Integrations for the Portfolio website.",
        tech: ["Python", "AWS Lambda", "REST API", "Todoist", "DNS Routing"],
        type: "Backend",
        link: "https://github.com/wildfan46/portfolio-ui-bff"
    },
    {
        title: "Discord Count Bot",
        description: "A Discord bot built with Python that tracks and counts specific activities in a server, providing statistics and insights.",
        tech: ["Python", "DynamoDB", "Discord API", "REST API", "DNS Routing"],
        type: "Backend",
        link: "https://github.com/wildfan46/discord-count-bot"
    }
];