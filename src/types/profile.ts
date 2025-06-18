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
    cv: string;
}

export type { Profile };