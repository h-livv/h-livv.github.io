import { Code, Briefcase, Video, Mail, type LucideIcon } from 'lucide-react';

export interface SocialLink {
  name: string;
  href: string;
  icon: LucideIcon;
}

export const socials: SocialLink[] = [
  {
    name: 'GitHub',
    href: 'https://github.com/h-livv',
    icon: Code
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/h-livv/',
    icon: Briefcase
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@h-livv',
    icon: Video
  },
  {
    name: 'Email',
    href: 'mailto:sh.harliv@gmail.com',
    icon: Mail
  }
];
