# UniPilot — Technical Specification

## Dependencies

### Core Framework

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^18.3.0 | UI framework |
| `react-dom` | ^18.3.0 | React DOM renderer |
| `react-router-dom` | ^6.26.0 | Client-side routing for 14+ screens |
| `typescript` | ^5.5.0 | Type safety |
| `vite` | ^5.4.0 | Build tool / dev server |
| `@vitejs/plugin-react` | ^4.3.0 | Vite React plugin |

### Styling

| Package | Version | Purpose |
|---------|---------|---------|
| `tailwindcss` | ^3.4.0 | Utility-first CSS framework |
| `postcss` | ^8.4.0 | CSS processing |
| `autoprefixer` | ^10.4.0 | Vendor prefix automation |
| `@tailwindcss/forms` | ^0.5.0 | Better form element styling |

### Animation

| Package | Version | Purpose |
|---------|---------|---------|
| `framer-motion` | ^11.3.0 | Page transitions, card animations, drag-and-drop, modals, scroll-triggered entrances |

### State Management

| Package | Version | Purpose |
|---------|---------|---------|
| `zustand` | ^4.5.0 | Lightweight global state for user profile, app data, UI state |

### Icons

| Package | Version | Purpose |
|---------|---------|---------|
| `lucide-react` | ^0.400.0 | All icons throughout the app |

### Utilities

| Package | Version | Purpose |
|---------|---------|---------|
| `clsx` | ^2.1.0 | Conditional class name joining |
| `tailwind-merge` | ^2.5.0 | Tailwind class conflict resolution |
| `date-fns` | ^3.6.0 | Date formatting and manipulation |

### Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@types/react` | ^18.3.0 | React type definitions |
| `@types/react-dom` | ^18.3.0 | React DOM type definitions |
| `eslint` | ^8.57.0 | Code linting |
| `@typescript-eslint/*` | ^7.0.0 | TypeScript ESLint rules |

---

## Component Inventory

### Layout (shared across screens)

| Component | Source | Notes |
|-----------|--------|-------|
| **AppShell** | Custom | Root layout: navbar + main content area + footer + mobile bottom nav. Conditionally renders footer (hidden on dashboard/chat screens). |
| **Navbar** | Custom | Fixed top bar with scroll-aware shadow. Logo, nav links (desktop), auth buttons, hamburger (mobile). Transparent → solid on scroll. |
| **MobileBottomNav** | Custom | Fixed bottom bar, 5 tabs. Active state with Primary color. Only visible < 640px. |
| **Footer** | Custom | Dark footer with link columns. Hidden on immersive screens (profile setup, chat). |

### Reusable Components (shared across multiple screens)

| Component | Source | Used By | Notes |
|-----------|--------|---------|-------|
| **Card** | Custom | All screens | Base card with hover lift + shadow transition. Accepts variant prop (default, featured, dark). |
| **Button** | Custom | All screens | 3 variants: primary (CTA/lime), secondary (outline), ghost. Size prop: sm, md, lg. Loading state with spinner. |
| **Input** | Custom | Profile setup, community, chat, filters | Light + dark theme variants. Support for icons, suffixes (%, ₹), floating labels. |
| **Badge** | Custom | University explorer, scholarships, visa, housing | 4 variants: default, success, primary, CTA. Pill shape. |
| **TabBar** | Custom | Scholarship hub, jobs, community | Segmented control with animated background indicator (layoutId in framer-motion). |
| **AIInsightCard** | Custom | Dashboard, scholarship hub, visa center | Gradient border-left, sparkle icon, AI label. Accepts message + optional action buttons. |
| **ProgressRing** | Custom | Dashboard, document vault | SVG circle with animated stroke-dashoffset. Size prop: sm, md, lg. Color prop. |
| **FilterChips** | Custom | University explorer, housing, jobs | Horizontal scroll container of toggleable pills. Active state with Primary bg. |
| **SearchBar** | Custom | Landing, university explorer, community, senior connect | Large variant (landing) and compact variant. Icon left, optional filter button right. |
| **BottomSheet** | Custom | University detail, scholarship detail, listing detail, booking modal | Mobile: slides up from bottom. Desktop: centered modal. Backdrop tap/click to dismiss. |
| **Toast** | Custom | All screens | Toast notification system with auto-dismiss. Position: bottom-right desktop, bottom-center mobile. |
| **Skeleton** | Custom | All screens | Pulsing gradient placeholder. Variants: text, card, circle, rect. |
| **HorizontalScroll** | Custom | Landing, university explorer, stories | Snap-scroll container with hidden scrollbar. Left/right fade gradients on edges. |
| **Avatar** | Custom | Community, senior connect, timeline, chat | Circle image with fallback initials. Size prop. Online indicator dot optional. |
| **ToggleSwitch** | Custom | Profile setup (gap year), community filters | iOS-style switch. Animated thumb slide + background color change. |
| **Stepper** | Custom | Profile setup | 3-step indicator with progress bar. Active (pill), completed (check), inactive (dot). |
| **ImageCarousel** | Custom | Housing listings, timeline | Swipeable image gallery with dot indicators. Touch + click navigation. |

### Screen-Specific Components

| Component | Screen | Notes |
|-----------|--------|-------|
| **HeroSection** | Landing | Animated heading lines, search bar, trust badges. Entrance sequence orchestrated. |
| **UniversityCard** | Landing + Explorer | Portrait 3:4 card with image overlay, bookmark button, acceptance badge. |
| **ScholarshipCard** | Landing + Hub | Full-width card with eligibility border-left, details grid, progress bar. |
| **StoryCard** | Landing | 16:9 thumbnail with play button overlay. |
| **CountryCard** | Profile Setup | Selectable card with flag, name, description. Animated selection state. |
| **BudgetSlider** | Profile Setup | Custom-styled range input with gradient fill, floating value display, preset buttons. |
| **ResultColumns** | Profile Setup | 3 columns (Dream/Target/Safe) with university cards. Slides up as overlay. |
| **StatusCard** | Dashboard | Square card with icon circle, label, value, optional progress ring. |
| **QuickActions** | Dashboard | Horizontal scroll of action pills. |
| **ActivityFeed** | Dashboard | Vertical list of activity items with icon + text + timestamp. |
| **KanbanBoard** | Application Tracker | Horizontal scrollable columns. Uses @dnd-kit for drag-and-drop. |
| **KanbanColumn** | Application Tracker | Column with color-coded header, droppable zone, card count. |
| **KanbanCard** | Application Tracker | Draggable card with university info, deadline, progress bar. |
| **DocumentCategory** | Document Vault | Icon card with file count, status dot. |
| **DocumentList** | Document Vault | File list with download/view actions. |
| **AIAlertsPanel** | Document Vault | Bottom panel with warning/success alerts. |
| **VisaTimeline** | Visa Center | Vertical timeline with nodes + stage cards. Line draws on scroll. |
| **TimelineNode** | Visa Center + Student Timeline | Circle node with variants: completed, current (pulse), future. |
| **PredictionCard** | Visa Center | Purple gradient card with approval % and timeline. Counter animation. |
| **PostCard** | Community | Feed post with avatar, content, media, action bar (upvote/downvote/comment/share). |
| **CreatePost** | Community | Input area with media/poll/link actions. |
| **ChannelSidebar** | Community | Channel list with colored icons, member counts. |
| **MentorCard** | Senior Connect | Profile card with overlapping avatar, stats, 3-tier pricing buttons. |
| **BookingModal** | Senior Connect | Calendar + time slots + notes + payment. |
| **ChatInterface** | AI Counselor | Full-screen chat with message bubbles, typing indicator, suggested prompts. |
| **MessageBubble** | AI Counselor | AI (light, left-aligned with avatar) and User (primary, right-aligned) variants. |
| **SuggestedPrompts** | AI Counselor | Horizontal scroll of prompt chips. Fades out after first message. |
| **JobCard** | Jobs | Listing card with logo, title, tags, apply button. |
| **TimelineMilestone** | Student Timeline | Alternating left/right cards on timeline. Media + reactions + tips. |
| **PricingCard** | Monetization | 3-tier pricing with feature lists. Pro card highlighted with border + glow. |
| **CommissionGrid** | Monetization | 6-item grid of revenue streams on purple gradient background. |

---

## Animation Implementation Plan

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Page transitions (fade + slide) | Framer Motion | `AnimatePresence` wrapping router outlet. Each screen wrapped in motion.div with exit/enter variants. | Medium |
| Hero heading stagger | Framer Motion | `motion.div` with `variants` — parent orchestrates staggerChildren: 0.15s, children fade + translateY. | Low |
| Hero search bar entrance | Framer Motion | `motion.div` with scale(0.95→1) + opacity, delay after heading animation. | Low |
| Card hover (lift + shadow) | CSS + Tailwind | `transition-all duration-250` + `hover:translate-y-[-4px] hover:shadow-xl`. Pure CSS, no JS. | Low |
| Section scroll entrance | Framer Motion | `whileInView` with translateY(30→0) + opacity. `viewport={{ once: true }}`. Applied via reusable wrapper component. | Low |
| Profile setup step transitions | Framer Motion | `AnimatePresence` with custom variants: exit slideLeft, enter slideRight. mode="wait". | Medium |
| Progress bar fill | Framer Motion | `motion.div` with animated `width` via `animate` prop. Duration 0.4s with spring easing. | Low |
| Country card selection | Framer Motion | `layout` prop for border/background transitions. Checkmark icon uses `initial={{ scale: 0 }}` → `animate={{ scale: 1 }}` with spring. | Low |
| Budget slider number | Framer Motion | `useMotionValue` + `useTransform` for real-time number update with spring physics. | Medium |
| Results overlay slide-up | Framer Motion | `motion.div` with `initial={{ y: "100%" }}` → `animate={{ y: 0 }}`. Spring transition. | Medium |
| Dashboard status cards stagger | Framer Motion | Parent `staggerChildren: 0.08`, children `whileInView` with translateY + opacity. | Low |
| AI insight entrance | Framer Motion | Fade in with 0.4s delay after cards. | Low |
| University cards stagger | Framer Motion | `whileInView` with `staggerChildren: 0.06`. translateY(40→0) + opacity. | Low |
| Card image zoom on hover | CSS | `overflow-hidden` container + `hover:scale-105` on image. Pure CSS transition. | Low |
| Bottom sheet / modal | Framer Motion | `AnimatePresence`. Mobile: `y: "100%" → 0`. Desktop: `scale: 0.95 → 1` + `opacity`. Backdrop: `opacity 0 → 1`. | Medium |
| Filter chip active transition | Framer Motion | `layoutId` on background pill for sliding indicator effect. | Low |
| Scholarship tab switch | Framer Motion | `AnimatePresence` with cross-fade: exit opacity 0, enter opacity 1. 0.2s. | Low |
| Eligibility bar width | Framer Motion | `motion.div` with `initial={{ width: 0 }}` → `animate={{ width: "X%" }}`. 0.6s ease-out. Triggered `whileInView`. | Low |
| Map pin popup | Framer Motion | Pin `scale: 1 → 1.2`. Popup `opacity 0 → 1` + `y: 10 → 0`. | Low |
| Housing image carousel | Framer Motion | `AnimatePresence` with `translateX` based on direction. 0.3s ease. | Medium |
| **Kanban drag-and-drop** | **@dnd-kit** | `@dnd-kit/core` + `@dnd-kit/sortable` for columns and cards. Sensors: pointer + keyboard. Drag overlay renders scaled/rotated card clone. | **High** |
| Kanban card drag lift | @dnd-kit + CSS | Drag overlay: `rotate: 3deg`, `scale: 1.05`, shadow-xl. Drop animation uses CSS transition on sortable item. | Medium |
| Kanban column count pulse | Framer Motion | `motion.span` with `scale: [1, 1.2, 1]` keyframe on count change. | Low |
| Document status dot pulse | CSS | `@keyframes pulse` — scale 1→1.3→1, 2s infinite. Pure CSS. | Low |
| AI alert slide-in | Framer Motion | `motion.div` with `initial={{ x: 100, opacity: 0 }}` → `animate={{ x: 0, opacity: 1 }}`. Stagger 0.1s. | Low |
| Visa timeline line draw | Framer Motion | `motion.div` with `initial={{ height: 0 }}` → `whileInView={{ height: "100%" }}`. 1.5s duration. | Medium |
| Timeline node pulse | CSS | `@keyframes ring-pulse` — scale 1→1.5, opacity 0.5→0, 2s infinite. Pseudo-element ring. | Low |
| Approval probability counter | Custom hook | `useCountUp(target, duration)` — requestAnimationFrame-based number interpolation with easeOut. | Medium |
| Community upvote pop | Framer Motion | `motion.span` with `scale: [1, 1.3, 1]` spring on click. | Low |
| Comment thread expand | Framer Motion | `AnimatePresence` with `height: 0 → auto` (using `animate={{ height: "auto" }}` from measured ref). | Medium |
| Mentor card entrance | Framer Motion | `whileInView` with `scale: 0.95 → 1` + opacity. Stagger 0.08s. | Low |
| Booking calendar | Framer Motion | Date cells stagger in 0.02s. Selected date scale pulse. | Low |
| Chat message send (user) | Framer Motion | `motion.div` `initial={{ x: 40, opacity: 0 }}` → `animate={{ x: 0, opacity: 1 }}`. 0.2s. | Low |
| Chat AI response | Framer Motion | Typing indicator dots (CSS pulse stagger). Then message slides in from left. Data cards scale in after text. | Medium |
| Suggested prompts fade-out | Framer Motion | `AnimatePresence` `exit={{ opacity: 0, y: -10 }}`. | Low |
| Job apply button transform | Framer Motion | `layoutId` or state-driven: button text morphs from "Apply" → "Applied ✓" with color transition. | Low |
| Timeline milestone entrance | Framer Motion | Alternating `whileInView`: left items `x: -40 → 0`, right items `x: 40 → 0`. 0.2s stagger per milestone. | Medium |
| Follow button click | Framer Motion | `scale: [1, 1.1, 1]` + text/icon swap. | Low |
| Pricing cards stagger | Framer Motion | `whileInView` `y: 30 → 0`, stagger 0.15s. Pro card has slight additional delay. | Low |
| Pro card glow pulse | CSS | `@keyframes glow` — box-shadow oscillates between shadow-xl and a larger purple glow. 3s infinite. | Low |
| Stats counter (landing) | Custom hook | Same `useCountUp` hook. Triggered `whileInView`. 1.5s duration. | Medium |
| Toast notification | Framer Motion | `AnimatePresence` with `y: 100% → 0` enter, `y: 0 → 100%` exit. Auto-dismiss after 4s. | Low |
| Mobile menu slide | Framer Motion | `motion.div` `x: "100%" → 0` from right. Backdrop fade. | Low |
| Navbar scroll shadow | React state + CSS | `useScrollPosition` hook. Toggle class at 50px threshold. Shadow transitions via CSS. | Low |
| Loading skeletons | CSS | `@keyframes shimmer` — background-position animation on gradient. Pure CSS, no JS. | Low |
| Scroll-triggered section reveals | Framer Motion | Reusable `<ScrollReveal>` wrapper using `whileInView` + `viewport={{ once: true, margin: "-50px" }}`. | Low |

---

## State & Logic Plan

### Global Store (Zustand)

**`useAppStore`** — main global store:

```typescript
interface AppState {
  // Navigation
  currentScreen: string;
  previousScreen: string | null;
  
  // User Profile (collected during onboarding, used across app)
  userProfile: {
    name: string;
    countryPreference: string[];
    budget: number; // in lakhs INR
    tenthPercent: number;
    twelfthPercent: number;
    ieltsScore: number;
    hasGapYear: boolean;
  };
  
  // App Data
  universities: University[];
  scholarships: Scholarship[];
  housingListings: Listing[];
  applications: Application[];
  documents: Document[];
  visaStage: number; // current visa stage index
  communityPosts: Post[];
  mentors: Mentor[];
  chatMessages: Message[];
  jobListings: Job[];
  timelineMilestones: Milestone[];
  
  // UI State
  isProfileComplete: boolean;
  isProUser: boolean;
  notifications: Notification[];
  activeChannel: string;
  
  // Actions
  setScreen: (screen: string) => void;
  updateProfile: (field: string, value: any) => void;
  addApplication: (app: Application) => void;
  moveApplication: (id: string, stage: string) => void;
  addDocument: (doc: Document) => void;
  sendMessage: (text: string) => void;
  toggleBookmark: (type: string, id: string) => void;
  followChannel: (channelId: string) => void;
  addPost: (post: Post) => void;
  upvotePost: (postId: string) => void;
}
```

### Local State (useState/useReducer)

| Screen | State | Approach |
|--------|-------|----------|
| Profile Setup | Current step (0-2), form values, results visible | `useState` for step, `useReducer` for form (multi-field), `useState` for results toggle |
| University Explorer | Active filters, search query, selected university | `useState` for filters/query, `useState` for selected uni (modal trigger) |
| Scholarship Hub | Active tab, expanded scholarship | `useState` for activeTab, `useState` for expandedId |
| Housing | View mode (map/list), active filters, selected listing | `useState` for view/mode/filters/selected |
| App Tracker | Columns data (derived from applications array) | Derived from global store, DnD handled by @dnd-kit sensors |
| Document Vault | Selected category, upload progress | `useState` for category, `useState` for upload state |
| Visa Center | Expanded stage, mistakes panel open | `useState` for expandedStage, `useState` for panelOpen |
| Community | Active channel, create post open, expanded post | `useState` for local UI, global store for posts |
| Senior Connect | Search query, selected filters, booking modal | `useState` for query/filters/modal |
| AI Counselor | Input text, isTyping, suggested prompts visible | `useState` for input/typing/promptsVisible. Chat history from global store. |
| Jobs | Active tab, filters | `useState` for tab/filters |
| Timeline | Selected milestone, follow state | `useState` for milestone modal, `useState` for isFollowing |
| Monetization | Billing period toggle | `useState` for period |

### Routing

React Router v6 with route-based code splitting:

```
/                    → Landing
/setup               → AI Profile Setup (stepper, query param: ?step=0|1|2)
/dashboard           → Dashboard
/explore             → University Explorer
/scholarships        → Scholarship Hub
/housing             → Housing Marketplace
/tracker             → Application Tracker
/documents           → Document Vault
/visa                → Visa Center
/community           → Community
/mentors             → Senior Connect
/counselor           → AI Counselor
/jobs                → Jobs & Internships
/timeline            → Student Timeline
/pricing             → Monetization
```

Lazy load all screen components with `React.lazy()` + `Suspense` (Skeleton fallback).

### Mock Data Architecture

All data lives in `src/data/` as static TypeScript arrays/objects:

- `universities.ts` — 20+ universities with full details
- `scholarships.ts` — 15+ scholarships with eligibility criteria
- `housing.ts` — 10+ listings with photos, prices, risk scores
- `applications.ts` — Kanban board initial data
- `documents.ts` — Document categories and files
- `posts.ts` — Community posts with comments
- `mentors.ts` — Mentor profiles with pricing tiers
- `jobs.ts` — Job listings by type
- `timeline.ts` — Timeline milestones

Mock data is realistic and consistent (e.g., Mohit's profile references Padua, scholarships reference real Italian programs).

### AI Counselor Logic

Simulated responses using pattern matching + pre-written response templates:

1. Parse user input for keywords (university names, scores, countries)
2. Match against response templates with highest keyword overlap
3. Inject real data from store (user profile, saved universities)
4. Add typing delay (1-2s) for realism
5. Return structured response with optional data cards

Response structure:
```typescript
interface AIResponse {
  text: string;
  cards?: DataCard[]; // referenced universities, scholarships, etc.
  actions?: Action[]; // "Apply to Padua", "View Scholarships"
}
```

### Kanban Drag-and-Drop Architecture

Using `@dnd-kit/core` + `@dnd-kit/sortable`:

- **Sensors**: `useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor))`
- **DndContext** wraps the board
- Each column is a `SortableContext` (vertical)
- Each card is a `useSortable` item
- On drag end: update application stage in global store, which re-renders columns
- Drag overlay renders a translucent clone of the dragged card

### Image Strategy

- **Generated images**: 10 key images (universities, students, housing) generated once, stored in `public/images/`
- **Avatars**: Colored circles with initials fallback (no external avatar service)
- **Icons**: All Lucide React, no custom icon SVGs needed
- **Flags**: Emoji flags (🇮🇹 🇩🇪 🇨🇦 🇦🇺), no flag library

### Responsive Strategy

- **Mobile-first** Tailwind breakpoints: `sm:640px md:768px lg:1024px xl:1280px`
- **Touch targets**: Minimum 44x44px on all interactive elements
- **Bottom nav**: Only visible on mobile (`lg:hidden`)
- **Sidebars**: Hidden on mobile, visible on desktop (`hidden lg:block`)
- **Horizontal scroll**: `overflow-x-auto snap-x snap-mandatory` with `-webkit-overflow-scrolling: touch`
- **Kanban on mobile**: Single column with swipe navigation between columns
