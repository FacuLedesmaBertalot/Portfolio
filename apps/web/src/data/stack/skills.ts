import type { Skill } from '@/types/skills';

export const skills = [
  { id: 'javascript', name: 'JavaScript', group: 'languages', icon: 'javascript' },
  { id: 'typescript', name: 'TypeScript', group: 'languages', icon: 'typescript' },
  { id: 'php', name: 'PHP', group: 'languages', icon: 'php' },

  { id: 'html', name: 'HTML', group: 'frontend', icon: 'html5' },
  { id: 'css', name: 'CSS', group: 'frontend', icon: 'css' },
  { id: 'scss', name: 'SCSS', group: 'frontend', icon: 'sass' },
  { id: 'react', name: 'React', group: 'frontend', icon: 'react' },
  { id: 'tailwindcss', name: 'Tailwind CSS', group: 'frontend', icon: 'tailwindcss' },
  { id: 'bootstrap', name: 'Bootstrap', group: 'frontend', icon: 'bootstrap' },
  { id: 'nextjs', name: 'Next.js', group: 'frontend', icon: 'nextdotjs', learning: true },

  { id: 'nodejs', name: 'Node.js', group: 'backend', icon: 'nodedotjs' },
  { id: 'express', name: 'Express', group: 'backend', icon: 'express' },
  { id: 'nestjs', name: 'NestJS', group: 'backend', icon: 'nestjs' },
  { id: 'prisma', name: 'Prisma', group: 'backend', icon: 'prisma' },
  { id: 'sequelize', name: 'Sequelize', group: 'backend', icon: 'sequelize' },
  { id: 'mongoose', name: 'Mongoose', group: 'backend', icon: 'mongoose' },

  { id: 'mysql', name: 'MySQL', group: 'databases', icon: 'mysql' },
  { id: 'mariadb', name: 'MariaDB', group: 'databases', icon: 'mariadb' },
  { id: 'mongodb', name: 'MongoDB', group: 'databases', icon: 'mongodb' },
  { id: 'postgresql', name: 'PostgreSQL', group: 'databases', icon: 'postgresql' },

  { id: 'git', name: 'Git', group: 'tools', icon: 'git' },
  { id: 'github', name: 'GitHub', group: 'tools', icon: 'github' },
  { id: 'postman', name: 'Postman', group: 'tools', icon: 'postman' },
  { id: 'docker', name: 'Docker', group: 'tools', icon: 'docker' },
  {
    id: 'github-actions',
    name: 'GitHub Actions',
    group: 'tools',
    icon: 'githubactions',
    learning: true,
  },
  { id: 'kubernetes', name: 'Kubernetes', group: 'tools', icon: 'kubernetes', learning: true },
  { id: 'aws', name: 'AWS', group: 'tools', icon: 'amazonwebservices', learning: true },
  { id: 'claude-code', name: 'Claude Code', group: 'tools', icon: 'claude', learning: true },
  { id: 'vitest', name: 'Vitest', group: 'tools', icon: 'vitest', learning: true },
] as const satisfies readonly Skill[];

export type SkillId = (typeof skills)[number]['id'];
