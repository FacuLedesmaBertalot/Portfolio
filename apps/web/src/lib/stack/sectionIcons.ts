import {
  AppWindow,
  BookOpen,
  CodeXml,
  Database,
  Server,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { SkillSectionId } from '@/types/skills';

export const sectionIcons: Readonly<Record<SkillSectionId, LucideIcon>> = {
  languages: CodeXml,
  frontend: AppWindow,
  backend: Server,
  databases: Database,
  tools: Wrench,
  learning: BookOpen,
};
