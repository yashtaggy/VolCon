import type { NGO, User, Event } from './types';

export const ngos: NGO[] = [
  { id: 'ngo-1', name: 'GreenFuture', description: 'Dedicated to environmental conservation and sustainability projects.', logoUrl: '/logos/greenfuture.svg' },
  { id: 'ngo-2', name: 'Helping Hands', description: 'A community-focused organization providing support to local families.', logoUrl: '/logos/helpinghands.svg' },
  { id: 'ngo-3', name: 'HealthBridge', description: 'Providing medical aid and health awareness in underserved areas.', logoUrl: '/logos/healthbridge.svg' },
  { id: 'ngo-4', name: 'EduPower', description: 'Empowering youth through education and mentorship programs.', logoUrl: '/logos/edupower.svg' },
];

export const users: User[] = [
  { id: 'user-1', name: 'Alice Johnson', email: 'alice@example.com', avatarUrl: 'https://picsum.photos/seed/avatar1/100/100', role: 'volunteer', interests: ['Environment', 'Animals'], availability: ['Weekends'] },
  { id: 'user-2', name: 'Bob Smith', email: 'bob@example.com', avatarUrl: 'https://picsum.photos/seed/avatar2/100/100', role: 'volunteer', interests: ['Community', 'Education'], availability: ['Weekdays'] },
  { id: 'user-3', name: 'Charlie Brown', email: 'charlie@example.com', avatarUrl: 'https://picsum.photos/seed/avatar3/100/100', role: 'ngo_admin' },
  { id: 'user-4', name: 'Diana Prince', email: 'diana@example.com', avatarUrl: 'https://picsum.photos/seed/avatar4/100/100', role: 'platform_admin' },
];

const today = new Date();
const getEventDate = (daysToAdd: number): string => {
  const date = new Date();
  date.setDate(today.getDate() + daysToAdd);
  return date.toISOString().split('T')[0];
};

export const events: Event[] = [
  { 
    id: 'event-1', 
    title: 'Community Park Cleanup', 
    description: 'Join us for a day of making our local park a cleaner, greener space for everyone. Gloves and bags will be provided.', 
    category: 'Environment', 
    date: getEventDate(7), 
    time: '09:00 AM', 
    location: 'Central Park', 
    volunteerLimit: 50, 
    ngoId: 'ngo-1', 
    volunteers: ['user-1'],
    status: 'active',
  },
  { 
    id: 'event-2', 
    title: 'Food Bank Sorting', 
    description: 'Help sort and package food donations for families in need. A great way to give back to your community.', 
    category: 'Community', 
    date: getEventDate(10), 
    time: '01:00 PM', 
    location: 'Community Food Bank', 
    volunteerLimit: 20, 
    ngoId: 'ngo-2', 
    volunteers: ['user-2'],
    status: 'active',
  },
  { 
    id: 'event-3', 
    title: 'Free Health Checkup Camp', 
    description: 'Assist medical professionals in a free health camp for the community. No medical experience required.', 
    category: 'Health', 
    date: getEventDate(14), 
    time: '10:00 AM', 
    location: 'Town Hall', 
    volunteerLimit: 30, 
    ngoId: 'ngo-3', 
    volunteers: [],
    status: 'active',
  },
  { 
    id: 'event-4', 
    title: 'After-School Tutoring', 
    description: 'Help students with their homework and studies. Subjects include Math, Science, and English.', 
    category: 'Education', 
    date: getEventDate(5), 
    time: '04:00 PM', 
    location: 'Public Library', 
    volunteerLimit: 15, 
    ngoId: 'ngo-4', 
    volunteers: ['user-2'],
    status: 'active',
  },
  {
    id: 'event-5',
    title: 'Animal Shelter Adoption Day',
    description: 'Help care for animals and assist potential adopters at our monthly adoption event.',
    category: 'Animals',
    date: getEventDate(21),
    time: '11:00 AM',
    location: 'City Animal Shelter',
    volunteerLimit: 25,
    ngoId: 'ngo-2',
    volunteers: ['user-1'],
    status: 'active',
  },
  { 
    id: 'event-6', 
    title: 'Tree Planting Initiative', 
    description: 'Help us plant 1,000 trees in the city watershed area to improve our local ecosystem.', 
    category: 'Environment', 
    date: getEventDate(-30), 
    time: '08:00 AM', 
    location: 'Green Valley', 
    volunteerLimit: 100, 
    ngoId: 'ngo-1', 
    volunteers: ['user-1', 'user-2'],
    status: 'completed',
  },
   { 
    id: 'event-7', 
    title: 'Senior Center Visit', 
    description: 'Spend time with elderly residents, playing games, reading, and sharing stories.', 
    category: 'Community', 
    date: getEventDate(-60), 
    time: '02:00 PM', 
    location: 'Golden Years Senior Center', 
    volunteerLimit: 10, 
    ngoId: 'ngo-2', 
    volunteers: [],
    status: 'completed',
  }
];
