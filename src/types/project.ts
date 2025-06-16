import type { Technology } from "./technology";

type Project = {
    name: string;
    description: string;
    technologies: Technology[];
    githubLink?: string;
    youtubeLink?: string;
    images: string[];
}

export type { Project };