import React, { useEffect, useState } from 'react';
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Preloader } from './components/Preloader';
import {
  CustomCursor,
  EASE_LUXE,
  ScrollProgressBar,
} from './components/MotionPrimitives';
import { HomePage } from './pages/HomePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { EventsPage } from './pages/EventsPage';
import { AboutPage } from './pages/AboutPage';
import { JournalPage } from './pages/JournalPage';
import { ContactPage } from './pages/ContactPage';

const PageWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -12 }}
    transition={{ duration: 0.45, ease: EASE_LUXE }}
  >
    {children}
  </motion.main>
);

const AnimatedRoutes: React.FC = () => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageWrapper>
              <HomePage />
            </PageWrapper>
          }
        />
        <Route
          path="/collections"
          element={
            <PageWrapper>
              <CollectionsPage />
            </PageWrapper>
          }
        />
        <Route
          path="/collections/:slug"
          element={
            <PageWrapper>
              <ProductDetailPage />
            </PageWrapper>
          }
        />
        <Route
          path="/events"
          element={
            <PageWrapper>
              <EventsPage />
            </PageWrapper>
          }
        />
        <Route
          path="/about"
          element={
            <PageWrapper>
              <AboutPage />
            </PageWrapper>
          }
        />
        <Route
          path="/journal"
          element={
            <PageWrapper>
              <JournalPage />
            </PageWrapper>
          }
        />
        <Route
          path="/contact"
          element={
            <PageWrapper>
              <ContactPage />
            </PageWrapper>
          }
        />
        <Route
          path="*"
          element={
            <PageWrapper>
              <HomePage />
            </PageWrapper>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

export function App() {
  const [showPreloader, setShowPreloader] = useState(() => {
    try {
      return !sessionStorage.getItem('rosella_preloader_seen');
    } catch {
      return true;
    }
  });

  const handlePreloaderDone = () => {
    setShowPreloader(false);
    try {
      sessionStorage.setItem('rosella_preloader_seen', '1');
    } catch {
      // Ignore sessionStorage restrictions
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <CartProvider>
        <BrowserRouter>
          <div className="grain-overlay" aria-hidden="true" />
          <ScrollProgressBar />
          <CustomCursor />
          {showPreloader && <Preloader onDone={handlePreloaderDone} />}
          <Navbar />
          <AnimatedRoutes />
          <Footer />
          <CartDrawer />
        </BrowserRouter>
      </CartProvider>
    </MotionConfig>
  );
}

export default App;
