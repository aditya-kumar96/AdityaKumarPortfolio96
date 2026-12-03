export interface PortfolioProfile {
    id: number
    full_name: string
    headline: string
    short_bio: string
    about: string
    profile_image: string | null
    location: string | null
    email: string
    phone: string | null
    linkedin_url: string | null
    github_url: string | null
    website_url: string | null
    resume_url: string | null
    is_available: boolean
    updated_at: string
}


export type PageId = 'overview' | 'projects' | 'experience' | 'about' | 'contact';

export type TransitionType = 'none' | 'push';

export type ProjectCategory = 'mobile' | 'backend' | 'kiosk' | 'spatial';
export const PORTFOLIO_CONFIG = { resumeUrl: "/assests/Resume.pdf" }

export interface ProjectSpecDetail {
    id: string;
    code: string;
    categoryLabel: string;
    category: ProjectCategory;
    title: string;
    shortTitle: string;
    summary: string;
    architectureOverview: string;
    tags: string[];
    searchTags: string;
    badgeLabel: string;
    accentColor: 'primary' | 'secondary' | 'tertiary';
    metrics: Array<{ label: string; value: string; highlight?: boolean }>;
    codeTitle: string;
    codeSnippet: string;
    invariants: string[];
    githubUrl: string;
    primaryCtaLabel: string;
    secondaryCtaLabel: string;
}

export interface PortfolioProject {
    id: number
    title: string
    slug: string
    description: string
    tech_stack: string
    github_url: string | null
    live_url: string | null
    featured: boolean
    is_published: boolean
}
export interface ExperienceRole {
    id: string;
    periodBadge: string;
    tenureLabel: string;
    title: string;
    company: string;
    accentBar: 'primary' | 'secondary' | 'outline';
    scope: string;
    contributions: string[];
    techStack: string[];
}


export interface PortfolioExperience {
    id: number
    company: string
    role: string
    location: string | null
    employment_type: string | null
    start_date: string
    end_date: string | null
    is_current: boolean
    description: string
    contributions: string[]
    tech_stack: string[]

    display_order: number
    is_published: boolean
    created_at: string
    updated_at: string
}