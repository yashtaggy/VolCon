export type NavItem = {
  title: string;
  href: string;
  disabled?: boolean;
};

export type MainNavItem = NavItem;

export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  mainNav: MainNavItem[];
};

export type UserRole = 'volunteer' | 'ngo_admin' | 'platform_admin';

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  role: UserRole;
  interests?: string[];
  availability?: string[];
};

export type NGO = {
  id: string;
  name: string;
  description: string;
  logoUrl: string;
};

export type Event = {
  id: string;
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  location: string;
  volunteerLimit: number;
  ngoId: string;
  volunteers: string[]; // array of user IDs
  status: 'active' | 'completed';
};
