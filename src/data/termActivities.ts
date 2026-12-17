export type TermKey = 'prelim' | 'midterm' | 'final';

export interface TermActivityItem {
  id: string;
  code?: string;
  title: string;
  type: 'Activity' | 'Laboratory Exercise' | 'Assignment' | 'Project';
  date: string;
  summary: string;
  technologies?: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface TermPageData {
  key: TermKey;
  eyebrow: string;
  title: string;
  description: string;
  activities: TermActivityItem[];
}

export const termPages: Record<TermKey, TermPageData> = {
  prelim: {
    key: 'prelim',
    eyebrow: 'Academic Term · ITC-C506',
    title: 'Prelim Term',
    description:
      'Dedicated section for activities, laboratory exercises, assignments, and academic outputs completed during the Prelim Term.',
    activities: [],
  },
  midterm: {
    key: 'midterm',
    eyebrow: 'Academic Term · ITC-C506',
    title: 'Midterm',
    description:
      'Dedicated section for activities, laboratory exercises, assignments, and academic outputs completed during the Midterm.',
    activities: [],
  },
  final: {
    key: 'final',
    eyebrow: 'Academic Term · ITC-C506',
    title: 'Final Term',
    description:
      'Dedicated section for activities, laboratory exercises, assignments, projects, and academic outputs completed during the Final Term.',
    activities: [],
  },
};
