
export interface Certificate {
    domain: string,
    title: string,
    issued: string,
    src: string
}

export interface Experience {
    type: string,
    status: {
        color: string,
        text: string
    },
    title: string,
    description: string,
    technologies: string[],
    detail?: string[],
    link?: string,
    butttonText: string,
    closeButtonText?: string;
}

export interface Svg {
    size?: string,
    class?: string
}

export interface Skill {
    name: string;
    icon: string;
}

export interface Skills {
    title: string,
    skills: Skill[]
}

export interface Contact {
    title: string,
    contents: string[],
    contactLinks: {
        name: string,
        icon: string,
        href: string,
        text: string,
        copy?: {
            data: string,
            text: string
        }
    }[],
    navLinks: {
        text: string,
        href: string
    }[]
}

export interface Point {
  x: number;
  y: number;
}

export interface NavNode {
  id: string;
  label: string;
  href: string;
  x: number;
  y: number;
  textOffsetY: number;
  textAnchor: "start" | "end";
}

export interface SubNode {
  x: number;
  y: number;
}