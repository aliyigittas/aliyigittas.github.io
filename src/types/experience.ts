import type { Technology } from "./technology";

type Experience = {
    title: string;
    link: string;
    company: string;
    companyIcon: string;
    location: string;
    period: string;
    description: string[];
    technologies: Technology[];
}

export type { Experience };