import { SocialWorkPost, GoalPost } from './types';

export const INITIAL_POSTS: SocialWorkPost[] = [
  {
    id: '1',
    title: 'Free Career Counselling Session',
    description: 'We organized a free career counselling session for over 200 students in the remote district. Experts from Medical, Engineering, and Law fields guided the students on their future paths. It was a day of enlightenment and hope.',
    imageUrl: 'https://picsum.photos/seed/career/800/600',
    date: '2023-10-15',
    tags: ['Education', 'Career Counselling']
  },
  {
    id: '2',
    title: 'Distribution of Study Material',
    description: 'Providing books, stationery, and backpacks to students who cannot afford them. Education is a right, not a privilege. We are committed to ensuring every child has the tools to learn.',
    imageUrl: 'https://picsum.photos/seed/books/800/800',
    date: '2023-11-02',
    tags: ['Education', 'Charity']
  },
  {
    id: '3',
    title: 'Medical Camp for Seniors',
    description: 'A free health checkup camp was organized for the elderly. We provided free medicines, blood pressure checks, and basic health consultations.',
    imageUrl: 'https://picsum.photos/seed/medical/800/500',
    date: '2023-12-10',
    tags: ['Health', 'Community']
  },
  {
    id: '4',
    title: 'Legal Aid Workshop',
    description: 'Helping locals understand the importance of valid documentation like Voter IDs and PAN cards. Our volunteers assisted over 50 families in applying for their legal documents.',
    imageUrl: 'https://picsum.photos/seed/legal/800/700',
    date: '2024-01-05',
    tags: ['Legal Aid', 'Awareness']
  },
  {
    id: '5',
    title: 'Pin Drop Silent Library Opening',
    description: 'We inaugurated a new silent library space for competitive exam aspirants. A quiet place to focus is essential for success in exams like UPSC and SSC.',
    imageUrl: 'https://picsum.photos/seed/library/800/600',
    date: '2024-02-20',
    tags: ['Library', 'Education']
  }
];

export const INITIAL_GOALS: GoalPost[] = [
  {
    id: '1',
    title: 'The Power of Micro-Donations',
    summary: 'How small contributions can build big changes.',
    description: 'Many people believe that philanthropy requires immense wealth. However, if every individual contributes just a small fraction of their daily surplus—be it money, time, or old clothes—the collective impact is massive. Our goal is to create a network of micro-donors who sustain local communities.',
    imageUrl: 'https://picsum.photos/seed/donation/800/600',
    date: '2023-09-01'
  },
  {
    id: '2',
    title: 'Community Teaching',
    summary: 'Educating one child at a time.',
    description: 'If you are educated, you have the power to change a life. We propose a "Teach One" initiative where every educated youth spends 1 hour a week teaching a younger student from an underprivileged background. This requires zero financial cost but yields infinite social returns.',
    imageUrl: 'https://picsum.photos/seed/teaching/800/600',
    date: '2023-10-20'
  }
];