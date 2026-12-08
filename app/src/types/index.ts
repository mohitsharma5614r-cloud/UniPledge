export interface UniversityDetailedInfo {
  applicationInfo: {
    portalName: string;
    portalUrl?: string;
    applicationFee: string;
    deadlines: { intake: string; date: string }[];
    steps: { step: number; title: string; description: string; crucialTip?: string; link?: string }[];
  };
  requiredDocuments: { name: string; notes: string; isMandatory: boolean }[];
  scholarships: { name: string; amount: string; deadline?: string; chance: string; description: string; link?: string }[];
  visaProcess: { 
    cost: string;
    processingTime: string;
    financialProofRequired: string;
    steps: { step: number; title: string; description: string; link?: string }[]; 
    tips: string[];
    embassyLink?: string;
  };
  postArrival?: {
    housingTips: string;
    insurance: string;
    residencePermit: string;
  };
}

export interface Course {
  id: string;
  name: string;
  category: string;
  tuition: number;
  duration: string;
  language: string;
  detailedInfo: UniversityDetailedInfo;
}

export interface University {
  id: string;
  name: string;
  country: string;
  city: string;
  ranking: number;
  acceptanceRate: number;
  tuition: number;
  courses: string[];
  programs?: Course[];
  image: string;
  photoCredit?: {
    author: string;
    source: string;
    license: string;
    licenseUrl?: string;
    context?: string;
  };
  description: string;
  hasScholarship?: boolean;
  rating?: number;
}

export interface Scholarship {
  id: string;
  name: string;
  amount: string;
  amountValue: number;
  description: string;
  deadline: string;
  requiredDocs: string[];
  previousWinners: number;
  acceptanceRate: number;
  eligibility: 'eligible' | 'maybe' | 'not-eligible';
  matchPercent: number;
  country: string;
  financialBreakdown: { label: string; amount: string; type: 'upfront' | 'monthly' | 'waiver' }[];
  consultantSecret: string;
  applicationSteps: { step: number; title: string; description: string; link?: string }[];
  documentChecklist: { name: string; consultantTip: string; isMandatory: boolean }[];
  timeline: { date: string; event: string }[];
  maintenanceRules: string[];
  disbursementMethod: string;
  eligibleUniversities: string[];
  eligibleCourses: string[];
}

export interface HousingListing {
  id: string;
  title: string;
  price: number;
  deposit: number;
  location: string;
  country?: string;
  city?: string;
  distance: string;
  image: string;
  features: string[];
  scamRisk: 'low' | 'medium' | 'high';
  landlordVerified: boolean;
  rating: number;
  reviewCount: number;
  university: string;
}

export interface Application {
  id: string;
  universityName: string;
  country: string;
  course: string;
  stage: 'research' | 'applied' | 'under-review' | 'accepted' | 'rejected' | 'enrolled';
  deadline: string;
  progress: number;
}

export interface Document {
  id: string;
  category: string;
  name: string;
  filename: string;
  uploadDate: string;
  status: 'complete' | 'pending' | 'missing';
  expiryDate?: string;
}

export interface VisaStage {
  id: string;
  name: string;
  description: string;
  status: 'completed' | 'current' | 'pending';
  icon: string;
}

export interface CommunityPost {
  id: string;
  author: {
    name: string;
    avatar: string;
    username: string;
    isVerified?: boolean;
    badge?: string;
  };
  channel: string;
  content: string;
  image?: string;
  upvotes: number;
  comments: number;
  timestamp: string;
  userUpvoted: boolean;
  userSaved: boolean;
  tags?: string[];
  hot?: boolean;
}

export interface Mentor {
  id: string;
  name: string;
  university: string;
  course: string;
  country: string;
  graduationYear: number;
  avatar: string;
  sessions: number;
  rating: number;
  helpfulPercent: number;
  tiers: {
    quick: { price: number; duration: string };
    deep: { price: number; duration: string };
    full: { price: number; duration: string };
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  cards?: DataCard[];
}

export interface DataCard {
  type: 'university' | 'scholarship';
  title: string;
  subtitle: string;
  action?: string;
}

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  isRemote: boolean;
  type: 'internship' | 'part-time' | 'research' | 'graduate';
  field: string;
  pay: string;
  description: string;
  postedAt: string;
}

export interface TimelineMilestone {
  id: string;
  date: string;
  title: string;
  description: string;
  image?: string;
  status: 'completed' | 'current' | 'future';
  tips?: string[];
  reactions: number;
  comments: number;
}

export interface UserProfile {
  name: string;
  countryPreference: string[];
  budget: number;
  tenthPercent: number;
  twelfthPercent: number;
  ieltsScore: number;
  hasGapYear: boolean;
  avatar: string;
}

export interface Channel {
  id: string;
  name: string;
  icon: string;
  color: string;
  memberCount: number;
}

export interface AIDossier {
  executiveSummary: string;
  dreamUniversities: { name: string; matchReason: string; acceptanceChance: string }[];
  targetUniversities: { name: string; matchReason: string; acceptanceChance: string }[];
  safeUniversities: { name: string; matchReason: string; acceptanceChance: string }[];
  topScholarships: { name: string; amount: string; deadline: string; actionPlan: string }[];
  visaProbability: string;
}
