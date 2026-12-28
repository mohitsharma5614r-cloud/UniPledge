import { BrowserRouter, Routes, Route, useLocation, useNavigationType } from 'react-router-dom';
import { Suspense, lazy, useLayoutEffect, useRef } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MobileBottomNav from '@/components/MobileBottomNav';
import LoadingScreen from '@/components/LoadingScreen';
import { UnlockProvider } from '@/context/UnlockContext';
import { AuthProvider } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import Ambience from '@/components/Ambience';
import { GiveToGetModal } from '@/components/GiveToGetModal';
const Landing = lazy(() => import('@/screens/Landing'));
const ProfileSetup = lazy(() => import('@/screens/ProfileSetup'));
const Profile = lazy(() => import('@/screens/Profile'));
const Settings = lazy(() => import('@/screens/Settings'));
const Dashboard = lazy(() => import('@/screens/Dashboard'));
const UniversityExplorer = lazy(() => import('@/screens/UniversityExplorer'));
const ScholarshipHub = lazy(() => import('@/screens/ScholarshipHub'));
const ExchangePrograms = lazy(() => import('@/screens/ExchangePrograms'));
const HousingMarketplace = lazy(() => import('@/screens/HousingMarketplace'));
const ApplicationTracker = lazy(() => import('@/screens/ApplicationTracker'));
const VisaCenter = lazy(() => import('@/screens/VisaCenter'));
const Community = lazy(() => import('@/screens/Community'));
const SeniorConnect = lazy(() => import('@/screens/SeniorConnect'));
const AICounselor = lazy(() => import('@/screens/AICounselor'));
const JobsInternships = lazy(() => import('@/screens/JobsInternships'));
const StudentTimeline = lazy(() => import('@/screens/StudentTimeline'));
const Monetization = lazy(() => import('@/screens/Monetization'));
const FundingGuide = lazy(() => import('@/screens/FundingGuide'));
const AIProfileEvaluator = lazy(() => import('@/screens/AIProfileEvaluator'));
const VoiceToSOP = lazy(() => import('@/screens/VoiceToSOP'));
const AIAgentSOPGenerator = lazy(() => import('@/screens/AIAgentSOPGenerator'));
const LoanMarketplace = lazy(() => import('@/screens/LoanMarketplace'));
const VisaSimulator = lazy(() => import('@/screens/VisaSimulator'));
const About = lazy(() => import('@/screens/About'));
const Careers = lazy(() => import('@/screens/Careers'));
const Privacy = lazy(() => import('@/screens/Privacy'));
const Terms = lazy(() => import('@/screens/Terms'));
const Contact = lazy(() => import('@/screens/Contact'));
const Cookies = lazy(() => import('@/screens/Cookies'));
const Auth = lazy(() => import('@/screens/Auth'));

function AppLayout({ children, hideFooter = false }: { children: React.ReactNode; hideFooter?: boolean }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--canvas)' }}>
      <Navbar />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[70] up-button up-button-blue">Skip to content</a>
      <main id="main-content" tabIndex={-1} className={hideFooter ? 'min-h-screen max-lg:pb-16' : 'min-h-screen'}>{children}</main>
      {!hideFooter && <Footer />}
      <MobileBottomNav />
      <GiveToGetModal />
      <Ambience />
    </div>
  );
}

function AppRoutes() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    if (previousPath.current !== pathname && navigationType !== 'POP' && !hash) window.scrollTo(0, 0);
    previousPath.current = pathname;
  }, [pathname, hash, navigationType]);

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/" element={<AppLayout><Landing /></AppLayout>} />
        <Route path="/setup" element={<ProtectedRoute><ProfileSetup /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><AppLayout><Profile /></AppLayout></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><AppLayout><Settings /></AppLayout></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute><AppLayout><Dashboard /></AppLayout></ProtectedRoute>} />
        <Route path="/explore" element={<AppLayout><UniversityExplorer /></AppLayout>} />
        <Route path="/scholarships" element={<AppLayout><ScholarshipHub /></AppLayout>} />
        <Route path="/exchanges" element={<AppLayout><ExchangePrograms /></AppLayout>} />
        <Route path="/housing" element={<AppLayout><HousingMarketplace /></AppLayout>} />
        <Route path="/tracker" element={<ProtectedRoute><AppLayout><ApplicationTracker /></AppLayout></ProtectedRoute>} />
        <Route path="/visa" element={<AppLayout><VisaCenter /></AppLayout>} />
        <Route path="/funding" element={<AppLayout><FundingGuide /></AppLayout>} />
        <Route path="/community" element={<AppLayout><Community /></AppLayout>} />
        <Route path="/mentors" element={<AppLayout><SeniorConnect /></AppLayout>} />
        <Route path="/counselor" element={<ProtectedRoute><AppLayout hideFooter><AICounselor /></AppLayout></ProtectedRoute>} />
        <Route path="/jobs" element={<AppLayout><JobsInternships /></AppLayout>} />
        <Route path="/timeline" element={<ProtectedRoute><AppLayout><StudentTimeline /></AppLayout></ProtectedRoute>} />
        <Route path="/pricing" element={<AppLayout><Monetization /></AppLayout>} />
        <Route path="/evaluate" element={<ProtectedRoute><AppLayout><AIProfileEvaluator /></AppLayout></ProtectedRoute>} />
        <Route path="/sop" element={<ProtectedRoute><AppLayout><VoiceToSOP /></AppLayout></ProtectedRoute>} />
        <Route path="/ai-consultant" element={<ProtectedRoute><AppLayout><AIAgentSOPGenerator /></AppLayout></ProtectedRoute>} />
        <Route path="/loans" element={<AppLayout><LoanMarketplace /></AppLayout>} />
        <Route path="/visa-simulator" element={<ProtectedRoute><AppLayout><VisaSimulator /></AppLayout></ProtectedRoute>} />
        <Route path="/about" element={<AppLayout><About /></AppLayout>} />
        <Route path="/careers" element={<AppLayout><Careers /></AppLayout>} />
        <Route path="/privacy" element={<AppLayout><Privacy /></AppLayout>} />
        <Route path="/terms" element={<AppLayout><Terms /></AppLayout>} />
        <Route path="/contact" element={<AppLayout><Contact /></AppLayout>} />
        <Route path="/cookies" element={<AppLayout><Cookies /></AppLayout>} />
        <Route path="/auth" element={<AppLayout hideFooter><Auth /></AppLayout>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <UnlockProvider>
        <BrowserRouter>
          <MotionConfig reducedMotion="user">
            <Suspense fallback={<LoadingScreen />}>
              <AppRoutes />
            </Suspense>
          </MotionConfig>
        </BrowserRouter>
      </UnlockProvider>
    </AuthProvider>
  );
}
