type Socials = {
    name: string;
    link: string;
    icon: string;
}

type Profile = {
    name: string;
    title: string;
    location: string;
    description: string;
    image: string;
    socials: Socials[];
}

export type { Profile };