import type { Channel } from '@/types';

export const channels: Channel[] = [
  { id: 'italy', name: 'Italy', icon: 'IT', color: '#10B981', memberCount: 12400 },
  { id: 'germany', name: 'Germany', icon: 'DE', color: '#3B82F6', memberCount: 8900 },
  { id: 'canada', name: 'Canada', icon: 'CA', color: '#EF4444', memberCount: 7200 },
  { id: 'australia', name: 'Australia', icon: 'AU', color: '#F59E0B', memberCount: 4500 },
  { id: 'architecture', name: 'Architecture', icon: 'AR', color: '#92400E', memberCount: 2100 },
  { id: 'cs', name: 'Computer Science', icon: 'CS', color: '#6B46C1', memberCount: 15600 },
  { id: 'business', name: 'Business', icon: 'BU', color: '#F97316', memberCount: 9800 },
  { id: 'scholarships', name: 'Scholarships', icon: 'SC', color: '#D4FF00', memberCount: 22100 },
  { id: 'housing', name: 'Housing', icon: 'HO', color: '#6B46C1', memberCount: 18700 },
  { id: 'visa', name: 'Visa', icon: 'VI', color: '#10B981', memberCount: 25400 },
];

export const visaStages = [
  { id: '1', name: 'Pre-enrollment', description: 'Receive your university acceptance letter and pay enrollment fee.', status: 'completed' as const, icon: 'check' },
  { id: '2', name: 'Visa Appointment', description: 'Book your visa appointment at the nearest embassy or consulate.', status: 'completed' as const, icon: 'calendar' },
  { id: '3', name: 'Document Preparation', description: 'Gather all required documents including financial proof and insurance.', status: 'current' as const, icon: 'file' },
  { id: '4', name: 'Biometrics', description: 'Attend your biometrics appointment for fingerprint and photo collection.', status: 'pending' as const, icon: 'fingerprint' },
  { id: '5', name: 'Visa Interview', description: 'Attend the visa interview with all original documents.', status: 'pending' as const, icon: 'message' },
  { id: '6', name: 'Approval & Collection', description: 'Receive your passport with visa stamp. Book your flight!', status: 'pending' as const, icon: 'plane' },
];

export const timelineMilestones = [
  { id: '1', date: 'June 2026', title: 'Applied to Padua University', description: 'Submitted my application for MSc Computer Science. Fingers crossed! The process was straightforward with the document checklist.', image: '/images/uni-padua.jpg', status: 'completed' as const, tips: ['Apply early for better chances', 'Double-check document translations'], reactions: 24, comments: 8 },
  { id: '2', date: 'July 2026', title: 'Scholarship Applied', description: 'Applied for DSU Toscana scholarship. The process was smoother than expected with UniPledge\'s guidance.', image: '/images/story-ananya.jpg', status: 'completed' as const, tips: ['Keep income certificates ready', 'Apply to multiple scholarships'], reactions: 18, comments: 5 },
  { id: '3', date: 'August 2026', title: 'Visa Approved!', description: 'Got my student visa after 4 weeks! The document checklist from UniPledge was a lifesaver.', image: '/images/story-rahul.jpg', status: 'completed' as const, tips: ['Book appointment early', 'Carry all original documents'], reactions: 45, comments: 12 },
  { id: '4', date: 'September 2026', title: 'Booked Accommodation', description: 'Found a shared apartment 0.5km from campus through the Housing Marketplace. Scam risk was low!', image: '/images/housing-room.jpg', status: 'current' as const, tips: ['Visit before paying deposit', 'Check landlord verification'], reactions: 12, comments: 3 },
  { id: '5', date: 'October 2026', title: 'Arrived in Italy!', description: 'Landed in Milan! The pre-departure checklist helped me pack everything I needed. So excited!', image: '/images/timeline-arrival.jpg', status: 'pending' as const, reactions: 67, comments: 23 },
  { id: '6', date: 'November 2026', title: 'First Semester Begins', description: 'Classes start next week! Met my classmates from 15 different countries.', status: 'future' as const, reactions: 0, comments: 0 },
];
