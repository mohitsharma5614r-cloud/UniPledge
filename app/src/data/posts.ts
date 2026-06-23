import type { CommunityPost } from '@/types';

export const communityPosts: CommunityPost[] = [
  {
    id: '1', author: { name: 'Priya K.', avatar: 'PK', username: '@priyak', isVerified: true, badge: 'PoliMi \'25' },
    channel: 'italy', content: 'Just got my acceptance from University of Padua! The waiting was nerve-wracking but so worth it. Anyone else joining Padua this fall?\n\nAlso, the AI counselor on UniPledge helped me optimize my SOP - highly recommend using it before submitting!',
    upvotes: 247, comments: 42, timestamp: '2h ago', userUpvoted: false, userSaved: false,
    tags: ['Admissions', 'Padua'], hot: true
  },
  {
    id: '2', author: { name: 'Alessandro V.', avatar: 'AV', username: '@ales_v', isVerified: true, badge: 'Visa Consultant' },
    channel: 'visa', content: 'URGENT UPDATE FOR INDIAN STUDENTS: The Mumbai consulate has just opened 500 new slots for September intake. If your status is "Pending", check the VFS portal immediately!\n\nPro tip: Carry original + 2 copies of everything. The officer asked for my IELTS original.',
    upvotes: 890, comments: 124, timestamp: '1h ago', userUpvoted: true, userSaved: true,
    tags: ['VFS Alert', 'India'], hot: true
  },
  {
    id: '3', author: { name: 'Ananya S.', avatar: 'AS', username: '@ananyas', badge: 'Sapienza \'24' },
    channel: 'scholarships', content: 'DSU Toscana scholarship amount increased to €7,655 for 2025! Just received the updated letter. If you\'re applying to any university in Tuscany region, do not miss this. The absolute key is getting your ISEE Parificato below €26k.',
    upvotes: 341, comments: 58, timestamp: '8h ago', userUpvoted: false, userSaved: false,
    tags: ['DSU Toscana', 'ISEE']
  },
  {
    id: '4', author: { name: 'Vikram R.', avatar: 'VR', username: '@vikramr', badge: 'TU Munich \'26' },
    channel: 'cs', content: 'For CS students going to Europe - start learning basic local languages NOW. While most master\'s courses are in English, daily life and getting a part-time job requires the local language. Duolingo + Pimsleur combo worked great for me.',
    upvotes: 156, comments: 35, timestamp: '1d ago', userUpvoted: false, userSaved: false,
    tags: ['Advice', 'Language']
  },
  {
    id: '5', author: { name: 'Neha Gupta', avatar: 'NG', username: '@nehag', isVerified: true },
    channel: 'housing', content: 'Found an amazing apartment in Turin for €400/month through UniPledge\'s housing marketplace. The scam check feature gave me confidence. Landlord is verified and super helpful! Avoiding the Facebook housing groups was the best decision.',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80', upvotes: 442, comments: 89, timestamp: '1d ago', userUpvoted: false, userSaved: true,
    tags: ['Turin', 'Success Story'], hot: true
  },
  {
    id: '6', author: { name: 'Arjun K.', avatar: 'AK', username: '@arjunk' },
    channel: 'germany', content: 'TU Munich winter semester applications open August 1. No tuition fees but you need €11,908 in a blocked account. Start preparing your documents early! I used Coracle for my blocked account, took exactly 2 days.',
    upvotes: 273, comments: 51, timestamp: '2d ago', userUpvoted: false, userSaved: false,
    tags: ['TUM', 'Blocked Account']
  },
];
