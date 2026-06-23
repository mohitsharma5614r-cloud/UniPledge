import { create } from 'zustand';
import type { UserProfile, ChatMessage, CommunityPost, Application, AIDossier } from '@/types';

interface AppState {
  currentScreen: string;
  userProfile: UserProfile;
  isProfileComplete: boolean;
  isProUser: boolean;
  chatMessages: ChatMessage[];
  communityPosts: CommunityPost[];
  applications: Application[];
  activeChannel: string;
  bookmarks: { type: string; id: string }[];
  showSuggestions: boolean;
  aiDossier: AIDossier | null;

  setScreen: (screen: string) => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  setProfileComplete: (val: boolean) => void;
  sendMessage: (msg: ChatMessage) => void;
  setShowSuggestions: (val: boolean) => void;
  upvotePost: (postId: string) => void;
  savePost: (postId: string) => void;
  addPost: (post: CommunityPost) => void;
  moveApplication: (id: string, stage: string) => void;
  toggleBookmark: (type: string, id: string) => void;
  setActiveChannel: (channel: string) => void;
  setAIDossier: (dossier: AIDossier) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentScreen: '/',
  userProfile: {
    name: 'Mohit',
    countryPreference: ['Italy'],
    budget: 10,
    tenthPercent: 78,
    twelfthPercent: 75,
    ieltsScore: 7.0,
    hasGapYear: false,
    avatar: 'https://api.dicebear.com/7.x/notionists/svg?seed=Felix&backgroundColor=f3f4f6',
  },
  isProfileComplete: true,
  isProUser: false,
  activeChannel: 'italy',
  showSuggestions: true,
  bookmarks: [],
  aiDossier: null,

  chatMessages: [
    {
      id: '1',
      sender: 'ai',
      text: "Hi! I'm your Strategy Architect. Ask me anything about universities, scholarships, or studying abroad!",
      timestamp: 'Just now',
    },
  ],

  communityPosts: [],

  applications: [],

  setScreen: (screen) => set({ currentScreen: screen }),
  updateProfile: (profile) =>
    set((state) => ({ userProfile: { ...state.userProfile, ...profile } })),
  setProfileComplete: (val) => set({ isProfileComplete: val }),
  sendMessage: (msg) =>
    set((state) => ({ chatMessages: [...state.chatMessages, msg] })),
  setShowSuggestions: (val) => set({ showSuggestions: val }),
  setActiveChannel: (channel) => set({ activeChannel: channel }),
  setAIDossier: (dossier) => set({ aiDossier: dossier }),

  upvotePost: (postId) =>
    set((state) => ({
      communityPosts: state.communityPosts.map((p) =>
        p.id === postId
          ? { ...p, upvotes: p.userUpvoted ? p.upvotes - 1 : p.upvotes + 1, userUpvoted: !p.userUpvoted }
          : p
      ),
    })),

  savePost: (postId) =>
    set((state) => ({
      communityPosts: state.communityPosts.map((p) =>
        p.id === postId ? { ...p, userSaved: !p.userSaved } : p
      ),
    })),

  addPost: (post) =>
    set((state) => ({
      communityPosts: [post, ...state.communityPosts],
    })),

  moveApplication: (id, stage) =>
    set((state) => ({
      applications: state.applications.map((a) =>
        a.id === id ? { ...a, stage: stage as Application['stage'] } : a
      ),
    })),

  toggleBookmark: (type, id) =>
    set((state) => {
      const exists = state.bookmarks.some((b) => b.type === type && b.id === id);
      return {
        bookmarks: exists
          ? state.bookmarks.filter((b) => !(b.type === type && b.id === id))
          : [...state.bookmarks, { type, id }],
      };
    }),
}));
