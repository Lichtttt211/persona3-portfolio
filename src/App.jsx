import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import BgmPlayer from './components/BgmPlayer';
import P3ClickSpark from './components/P3ClickSpark';
import PageTransition from './components/PageTransition';
import HomeMenu from './pages/HomeMenu';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const WorksPage = lazy(() => import('./pages/WorksPage'));
const ResumePage = lazy(() => import('./pages/ResumePage'));
const CertsPage = lazy(() => import('./pages/CertsPage'));
const SocialsPage = lazy(() => import('./pages/SocialsPage'));

function AnimatedRoutes({ locale }) {
  const location = useLocation();
  const hasNavigatedRef = useRef(false);
  const prevPathRef = useRef(location.pathname);

  if (prevPathRef.current !== location.pathname) {
    hasNavigatedRef.current = true;
    prevPathRef.current = location.pathname;
  }

  const playHomeBackWave = hasNavigatedRef.current;

  return (
    <Suspense fallback={<div className="p3-loading-fallback" />}>
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition variant="default" active={playHomeBackWave}>
              <HomeMenu locale={locale} />
            </PageTransition>
          }
        />
        <Route
          path="/about"
          element={
            <PageTransition variant="about">
              <AboutPage locale={locale} />
            </PageTransition>
          }
        />
        <Route
          path="/works"
          element={
            <PageTransition variant="works">
              <WorksPage locale={locale} />
            </PageTransition>
          }
        />
        <Route
          path="/resume"
          element={
            <PageTransition variant="resume">
              <ResumePage locale={locale} />
            </PageTransition>
          }
        />
        <Route
          path="/certs"
          element={
            <PageTransition variant="certs">
              <CertsPage locale={locale} />
            </PageTransition>
          }
        />
        <Route
          path="/socials"
          element={
            <PageTransition variant="socials">
              <SocialsPage locale={locale} />
            </PageTransition>
          }
        />
        <Route
          path="*"
          element={
            <PageTransition variant="default" active={playHomeBackWave}>
              <HomeMenu locale={locale} />
            </PageTransition>
          }
        />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  const [locale, setLocale] = useState('id');

  // Prefetch subpage chunks gently right after initial paint for zero-lag navigation
  useEffect(() => {
    const t = setTimeout(() => {
      import('./pages/AboutPage');
      import('./pages/WorksPage');
      import('./pages/ResumePage');
      import('./pages/CertsPage');
      import('./pages/SocialsPage');
    }, 500);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="p3-app-root">
      <P3ClickSpark />
      <BgmPlayer
        locale={locale}
        onToggleLocale={() => setLocale((l) => (l === 'en' ? 'id' : 'en'))}
      />
      <AnimatedRoutes locale={locale} />
    </main>
  );
}
