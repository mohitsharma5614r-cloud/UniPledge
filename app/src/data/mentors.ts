import type { Mentor } from '@/types';

export const mentors: Mentor[] = [
  {
    id: '1', name: 'Arjun Mehta', university: 'University of Padua',
    course: 'MSc Computer Science', country: 'Italy', graduationYear: 2024,
    avatar: '/images/mentor-avatar.jpg', sessions: 45, rating: 4.9, helpfulPercent: 98,
    tiers: { quick: { price: 149, duration: '15 min' }, deep: { price: 299, duration: '30 min' }, full: { price: 599, duration: '60 min' } },
  },
  {
    id: '2', name: 'Sneha Patel', university: 'Politecnico di Torino',
    course: 'MSc Data Science', country: 'Italy', graduationYear: 2023,
    avatar: '/images/mentor-avatar.jpg', sessions: 32, rating: 4.8, helpfulPercent: 96,
    tiers: { quick: { price: 149, duration: '15 min' }, deep: { price: 299, duration: '30 min' }, full: { price: 599, duration: '60 min' } },
  },
  {
    id: '3', name: 'Rohan Gupta', university: 'Sapienza University',
    course: 'MSc AI', country: 'Italy', graduationYear: 2024,
    avatar: '/images/mentor-avatar.jpg', sessions: 28, rating: 4.7, helpfulPercent: 94,
    tiers: { quick: { price: 149, duration: '15 min' }, deep: { price: 299, duration: '30 min' }, full: { price: 599, duration: '60 min' } },
  },
  {
    id: '4', name: 'Priya Sharma', university: 'TU Munich',
    course: 'MSc Robotics', country: 'Germany', graduationYear: 2023,
    avatar: '/images/mentor-avatar.jpg', sessions: 56, rating: 4.9, helpfulPercent: 99,
    tiers: { quick: { price: 149, duration: '15 min' }, deep: { price: 299, duration: '30 min' }, full: { price: 599, duration: '60 min' } },
  },
  {
    id: '5', name: 'Karthik Iyer', university: 'University of Milan',
    course: 'MBA', country: 'Italy', graduationYear: 2022,
    avatar: '/images/mentor-avatar.jpg', sessions: 41, rating: 4.6, helpfulPercent: 92,
    tiers: { quick: { price: 149, duration: '15 min' }, deep: { price: 299, duration: '30 min' }, full: { price: 599, duration: '60 min' } },
  },
  {
    id: '6', name: 'Divya Nair', university: 'University of Toronto',
    course: 'MSc Life Sciences', country: 'Canada', graduationYear: 2023,
    avatar: '/images/mentor-avatar.jpg', sessions: 38, rating: 4.8, helpfulPercent: 97,
    tiers: { quick: { price: 149, duration: '15 min' }, deep: { price: 299, duration: '30 min' }, full: { price: 599, duration: '60 min' } },
  },
];
