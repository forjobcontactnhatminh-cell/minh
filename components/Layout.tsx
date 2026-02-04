import React, { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { SocialSidebar } from './SocialSidebar';

interface LayoutProps {
  children: ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <SocialSidebar />
      <main className="flex-grow pt-[72px] md:pt-[80px]">
        {children}
      </main>
      <Footer />
    </div>
  );
};