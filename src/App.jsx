import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Link, Navigate, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RouteSeo from './components/RouteSeo';

const Home = lazy(() => import('./pages/Home'));
const Recipes = lazy(() => import('./pages/Recipes'));
const Categories = lazy(() => import('./pages/Categories'));
const About = lazy(() => import('./pages/About'));
const RecipeDetailPage = lazy(() => import('./pages/RecipeDetailPage'));
const PressMedia = lazy(() => import('./pages/PressMedia'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const TermsConditions = lazy(() => import('./pages/TermsConditions'));
const Accessibility = lazy(() => import('./pages/Accessibility'));
const CookiesConsent = lazy(() => import('./pages/CookiesConsent'));
const Contact = lazy(() => import('./pages/Contact'));
const Disclaimer = lazy(() => import('./pages/Disclaimer'));
const EditorialPolicy = lazy(() => import('./pages/EditorialPolicy'));

const NotFound = () => (
  <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
    <p className="font-semibold uppercase tracking-widest text-hunter-green">404</p>
    <h1 className="mt-3 text-4xl font-bold text-cafe-noir">Page not found</h1>
    <p className="mt-4 text-lg text-gray-700">
      That page may have moved or is not available yet.
    </p>
    <Link
      to="/recipes"
      className="mt-8 inline-flex rounded-lg bg-hunter-green px-6 py-3 font-semibold text-white hover:bg-dark-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hunter-green"
    >
      Browse the recipe index
    </Link>
  </section>
);

function App() {
  return (
    <Router>
      
      <RouteSeo />
      <div className="min-h-screen bg-khaki flex flex-col">
        <a
          href="#main-content"
          className="sr-only z-50 rounded bg-white px-4 py-2 text-cafe-noir focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="flex-grow">
          <Suspense fallback={<div className="min-h-[40vh]" aria-label="Loading page" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/recipes" element={<Recipes />} />
              <Route path="/recipe-index" element={<Navigate to="/recipes" replace />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/press-media" element={<PressMedia />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-and-conditions" element={<TermsConditions />} />
              <Route path="/disclaimer" element={<Disclaimer />} />
              <Route path="/editorial-policy" element={<EditorialPolicy />} />
              <Route path="/accessibility" element={<Accessibility />} />
              <Route path="/cookies-and-consent" element={<CookiesConsent />} />
              <Route path="/recipes/:slug" element={<RecipeDetailPage />} />
              <Route path="/recipe/:id" element={<RecipeDetailPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
