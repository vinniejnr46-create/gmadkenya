export type PageId = 'home' | 'about' | 'projects' | 'events' | 'contact';

export type ProjectCategory =
  | 'All'
  | 'Sustainability'
  | 'Youth & Education'
  | 'Food Security'
  | 'Civic Action';

export type ProjectStatus = 'Active' | 'Upcoming' | 'Completed';

export interface CommunityProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  district: string;
  status: ProjectStatus;
  summary: string;
  description: string;
  impactMetric: string;
  volunteersCount: number;
  volunteersNeeded: number;
  hoursLogged: number;
  coordinator: string;
  schedule: string;
  image?: string;
  imageAlt?: string;
  highlights: string[];
}

export type EventCategory = 'Volunteer Build' | 'Youth Workshop' | 'Food Drive' | 'Town Hall';

export interface CommunityEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  startTime: string;
  endTime: string;
  location: string;
  district: string;
  category: EventCategory;
  description: string;
  host: string;
  spotsTotal: number;
  spotsTaken: number;
  projectId?: string;
}

export interface HeroSlide {
  id: string;
  headline: string;
  subtitle: string;
  ctaLabel: string;
  targetPage: PageId;
  focusLabel: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  chapter: string;
  bio: string;
  initials: string;
}
