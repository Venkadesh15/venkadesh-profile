import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import TabNavigation from '@/components/TabNavigation';
import ThemeToggle from '@/components/ThemeToggle';
import AboutTab from '@/components/tabs/AboutTab';
import ResumeTab from '@/components/tabs/ResumeTab';
import PortfolioTab from '@/components/tabs/PortfolioTab';
import BlogTab from '@/components/tabs/BlogTab';
import ContactTab from '@/components/tabs/ContactTab';

const Index = () => {
  const [activeTab, setActiveTab] = useState('about');

  // Listen for tab change events from Sidebar
  useEffect(() => {
    const handleTabChange = (e: CustomEvent<string>) => {
      setActiveTab(e.detail);
    };
    
    document.addEventListener('changeTab', handleTabChange as EventListener);
    return () => document.removeEventListener('changeTab', handleTabChange as EventListener);
  }, []);

  const renderTabContent = () => {
    switch (activeTab) {
      case 'about':
        return <AboutTab />;
      case 'resume':
        return <ResumeTab />;
      case 'portfolio':
        return <PortfolioTab />;
      case 'blog':
        return <BlogTab />;
      case 'contact':
        return <ContactTab />;
      default:
        return <AboutTab />;
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4 lg:py-12 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:items-start">
          {/* Sidebar - Profile Card */}
          <Sidebar />

          {/* Main Content */}
          <main className="flex-1 min-w-0 relative z-0">
            {/* Header with Tab Navigation and Theme Toggle */}
            <div className="flex items-center justify-between gap-4 mb-8">
              <TabNavigation activeTab={activeTab} onTabChange={setActiveTab} />
              <ThemeToggle />
            </div>

            {/* Tab Content */}
            <div className="content-card">
              {renderTabContent()}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Index;