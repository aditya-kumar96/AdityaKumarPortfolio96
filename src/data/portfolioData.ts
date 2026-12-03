import type { ExperienceRole, ProjectSpecDetail } from '../types/portfolio';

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

/**
 * Generates and downloads a valid, cleanly formatted single-page PDF resume
 * directly in the browser without external dependencies.
 */
export function downloadResumePdf(): void {
  const lines = [
    'ALEX CHEN',
    'Staff / Senior Mobile & Full-Stack Engineer',
    'San Francisco, CA (Remote Worldwide) | alex@chen.engineering | GPG: 0x8F4E27A1',
    '',
    'SUMMARY',
    '5+ years architecting cross-platform React Native (Fabric/JSI) apps, native Android',
    'Kotlin kiosk systems, and high-concurrency Python/FastAPI distributed backends.',
    '',
    'EXPERIENCE',
    'Lead Mobile & Full-Stack Engineer — ScaleFlow Systems (2022 - Present)',
    '  * Eliminated JS bridge overhead (-68% latency) via C++ & Kotlin TurboModules.',
    '  * Mentored 6 engineers on TypeScript strictness and offline SQLite WAL sync.',
    '  * Cut store release cycle times with GitHub Actions & automated EAS pipelines.',
    '',
    'Senior Software Engineer (Mobile & Android) — CloudSync Labs (2020 - 2022)',
    '  * Built EMV POS & retail kiosk apps in Kotlin/Java with SQLCipher offline vault.',
    '  * Implemented Protobuf/WebSocket reconnection protocols for cellular resilience.',
    '',
    'Full-Stack Software Engineer — Horizon DevTools (2019 - 2020)',
    '  * Shipped React/Next.js telemetry dashboards & FastAPI/Pydantic APIs.',
    '',
    'CORE STACK',
    'Mobile: React Native, Fabric, TurboModules, C++ JSI, Kotlin, Java, Skia 2D, SQLite',
    'Backend & Web: Python 3.12, FastAPI, PostgreSQL, Redis Streams, React 19, TypeScript',
  ];

  const escapePdfText = (str: string) =>
    str.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');

  const streamCommands = [
    'BT',
    '/F1 11 Tf',
    '50 750 Td',
    '15 TL',
    ...lines.map((line, i) =>
      i === 0
        ? `/F2 16 Tf (${escapePdfText(line)}) Tj T* /F1 10 Tf`
        : `(${escapePdfText(line)}) Tj T*`
    ),
    'ET',
  ].join('\n');

  const objects: string[] = [];
  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');
  objects.push(
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >>\nendobj\n'
  );
  objects.push('4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n');
  objects.push('5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n');
  objects.push(
    `6 0 obj\n<< /Length ${streamCommands.length} >>\nstream\n${streamCommands}\nendstream\nendobj\n`
  );

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [];
  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets) {
    pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Alex_Chen_Senior_Mobile_FullStack_Resume.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
