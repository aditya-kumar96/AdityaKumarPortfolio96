import type { ExperienceRole } from '../types/portfolio';

export const PORTRAIT_IMAGE_URL = '/src/assets/images/alex_chen_portrait_1795816976212.jpg';

export const GPG_FINGERPRINT = '4BF1 88DA 2950 0C6B EE3E 76C4 90A3 F520 D46B EF19';

export const GPG_KEY_BLOCK = `pub   rsa4096 2021-03-15 [SC] [expires: 2026-03-15]
      4BF188DA29500C6BEE3E76C490A3F520D46BEF19
uid           [ultimate] Alex Chen <alex@chen.engineering>
sub   rsa4096 2021-03-15 [E] [expires: 2026-03-15]`;



export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'scaleflow',
    periodBadge: '2022 – Present',
    tenureLabel: 'Present Role · 2+ Years',
    title: 'Lead Mobile & Full-Stack Engineer',
    company: 'ScaleFlow Systems',
    accentBar: 'primary',
    scope:
      'Spearheaded cross-platform mobile architecture redesign on React Native (New Architecture / Fabric) and high-throughput async Python/FastAPI microservices.',
    contributions: [
      'Architected real-time streaming pipeline utilizing custom C++ & Kotlin TurboModules to eliminate JavaScript bridge serialization bottlenecks.',
      'Mentored a distributed team of 6 engineers on TypeScript strict patterns, React Native performance profiling, and resilient offline SQLite synchronization algorithms.',
      'Implemented robust CI/CD pipelines using GitHub Actions and automated EAS build testing suites, cutting cycle release duration for both iOS and Android stores.',
    ],
    techStack: [
      'React Native (Fabric)',
      'TypeScript',
      'Kotlin',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'Redis',
      'Docker',
    ],
  },
  {
    id: 'cloudsync',
    periodBadge: '2020 – 2022',
    tenureLabel: 'Mobile Systems · 2 Years',
    title: 'Senior Software Engineer (Mobile & Android)',
    company: 'CloudSync Labs',
    accentBar: 'secondary',
    scope:
      'Focused on multi-platform client applications, offline-first data replication, and native Android integrations.',
    contributions: [
      'Built retail kiosk companion apps and payment hardware integrations using Kotlin and Java for dedicated commercial merchant POS terminals.',
      'Implemented bidirectional WebSocket reconnection protocols with binary payload encoding (Protobuf/MessagePack), substantially reducing bandwidth overhead on intermittent cellular networks.',
      'Developed automated end-to-end integration tests using Maestro and Detox for regression-free releases across multiple hardware screen form factors.',
    ],
    techStack: [
      'React Native',
      'Android (Kotlin/Java)',
      'TypeScript',
      'SQLite',
      'WebSockets',
      'Python',
      'Node.js',
    ],
  },
  {
    id: 'horizon',
    periodBadge: '2019 – 2020',
    tenureLabel: 'Foundation · 1 Year',
    title: 'Full-Stack Software Engineer',
    company: 'Horizon DevTools',
    accentBar: 'outline',
    scope:
      'Full-stack web and mobile tooling development, customer-facing dashboards, and internal REST API services.',
    contributions: [
      'Designed and shipped performant React/Next.js monitoring dashboards displaying live service health metrics and event telemetry without memory churn.',
      'Built automated schema validation layers using Pydantic and OpenAPI specifications for high-availability FastAPI backend services.',
    ],
    techStack: [
      'React.js',
      'TypeScript',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'TailwindCSS',
    ],
  },
];
