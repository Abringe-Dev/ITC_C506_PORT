import {
  Home,
  User,
  GraduationCap,
  FolderGit2,
  LineChart,
  Award,
  Mail,
  Folder,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  label: string;
  sublabel?: string;
  to: string;
  icon: LucideIcon;
  group: 'primary' | 'course' | 'secondary' | 'terms';
  pageTitle: string;
}

export const navItems: NavItem[] = [
  {
    label: 'Home',
    to: '/',
    icon: Home,
    group: 'primary',
    pageTitle: 'John Mark Abringe — Academic ePortfolio',
  },
  {
    label: 'About Me',
    to: '/about',
    icon: User,
    group: 'primary',
    pageTitle: 'About Me — John Mark Abringe',
  },
  {
    label: 'Academic Journey',
    to: '/academic-journey',
    icon: GraduationCap,
    group: 'primary',
    pageTitle: 'Academic Journey — John Mark Abringe',
  },
  {
    label: 'Projects & Artifacts',
    to: '/projects',
    icon: FolderGit2,
    group: 'primary',
    pageTitle: 'Projects & Artifacts — John Mark Abringe',
  },
  {
    label: 'ITC-C506',
    sublabel: 'Predictive Modeling',
    to: '/itc-c506',
    icon: LineChart,
    group: 'course',
    pageTitle: 'ITC-C506: Predictive Modeling — John Mark Abringe',
  },
  {
    label: 'Skills & Certifications',
    to: '/skills',
    icon: Award,
    group: 'secondary',
    pageTitle: 'Skills & Certifications — John Mark Abringe',
  },
  {
    label: 'Contact',
    to: '/contact',
    icon: Mail,
    group: 'secondary',
    pageTitle: 'Contact — John Mark Abringe',
  },
  {
    label: 'Prelim Term',
    to: '/prelim-term',
    icon: Folder,
    group: 'terms',
    pageTitle: 'Prelim Term — John Mark Abringe',
  },
  {
    label: 'Midterm',
    to: '/midterm',
    icon: Folder,
    group: 'terms',
    pageTitle: 'Midterm — John Mark Abringe',
  },
  {
    label: 'Final Term',
    to: '/final-term',
    icon: Folder,
    group: 'terms',
    pageTitle: 'Final Term — John Mark Abringe',
  },
];
