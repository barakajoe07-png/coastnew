/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import BookingForm from './components/BookingForm';
import Amenities from './components/Amenities';
import Benefits from './components/Benefits';

import Carousel from './components/Carousel';
import SEORoutesContent from './components/SEORoutesContent';
import Footer from './components/Footer';
import BottomNav from './components/BottomNav';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import CookieNotice from './components/CookieNotice';
import PrintTicket from './components/PrintTicket';
import Help from './components/Help';
import Account from './components/Account';
import SkeletonLoader from './components/SkeletonLoader';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [displayedTab, setDisplayedTab] = useState('home');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setDisplayedTab(activeTab);
      setIsLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 350);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const pageVariants = {
    initial: { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.25, ease: 'easeOut' } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: 'easeIn' } },
  };

  return (
    <div className="min-h-screen bg-[#f4f6ff] font-sans relative overflow-x-hidden pb-safe">
      <div className="w-full md:max-w-3xl lg:max-w-4xl xl:max-w-5xl mx-auto bg-[#fcfcff] min-h-screen shadow-2xl relative flex flex-col">
        <Header />
        
        <main className="flex-1 w-full overflow-hidden pt-2.5 md:pt-0 pb-20">
          <AnimatePresence mode="wait">
            {isLoading ? (
              <SkeletonLoader key={`skeleton-${activeTab}`} tab={activeTab} />
            ) : (
              <motion.div
                key={displayedTab}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="w-full"
              >
                {displayedTab === 'home' && (
                  <>
                    <BookingForm />
                    <Amenities />
                    <Benefits />

                    <Carousel />
                    <SEORoutesContent />
                    <Footer />
                  </>
                )}
                {displayedTab === 'print' && <PrintTicket />}
                {displayedTab === 'help' && <Help />}
                {displayedTab === 'account' && <Account setActiveTab={setActiveTab} />}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <FloatingWhatsApp />
        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
        <CookieNotice />
      </div>
    </div>
  );
}
