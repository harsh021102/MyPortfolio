import { Outlet } from 'react-router-dom';
import Navbar from '../components/Layout/Navbar';
import Footer from '../components/Layout/Footer';
import SkipToContent from '../components/Layout/SkipToContent';
import ScrollManager from '../components/Layout/ScrollManager';
import ScrollProgress from '../components/UI/ScrollProgress';
import BackToTop from '../components/UI/BackToTop';
import { useApplyTheme } from '../hooks/useApplyTheme';

const RootLayout = () => {
  useApplyTheme();

  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary">
      <SkipToContent />
      <ScrollManager />
      <ScrollProgress />
      <Navbar />
      <main id="main-content" className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default RootLayout;
