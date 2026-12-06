import type { Education, LinkItem, Role } from '../types'

export const profile = {
  name: 'Ajay More',
  title: 'Senior Software Engineer',
  company: 'Eumentis',
  companyUrl: 'https://eumentis.com/',
  tagline: 'I build web and mobile apps, and AI features.',
  about:
    'Hey! I’m a full-stack engineer based in Pune with about 3 years of experience. I take features from design to development, testing and production, mostly in React, TypeScript and Node.js, with React Native apps and AI voice calling on the side.',
}

export const roles: Role[] = [
  { title: 'Senior Software Engineer', period: 'July 2026 – Present', current: true },
  { title: 'Junior Developer', period: 'July 2024 – June 2026' },
  { title: 'Intern', period: 'December 2023 – April 2024' },
]

export const tech: string[] = [
  'React', 'TypeScript', 'JavaScript', 'Node.js', 'Express', 'React Native', 'Expo', 'GraphQL', 'Hasura', 'PostgreSQL',
  'MySQL', 'MongoDB', 'Tailwind', 'AWS', 'CI/CD', 'LangChain', 'Jest', 'Vitest', 'Python', 'Java', 'n8n', 'Claude',
]

export const education: Education[] = [
  { degree: 'B.E. in Information Technology', school: 'PES Modern College of Engineering, Pune', years: '2021 – 2024' },
  { degree: 'Diploma in Computer Science', school: 'Government Polytechnic, Pune', years: '2018 – 2021' },
]

export const links: LinkItem[] = [
  { label: 'GitHub', href: 'https://github.com/AJay6600' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ajay-more-62b309251/' },
  { label: 'Instagram', href: 'https://www.instagram.com/aj.aymore/' },
  { label: 'Email', href: 'mailto:ajaymore0634@gmail.com' },
]
