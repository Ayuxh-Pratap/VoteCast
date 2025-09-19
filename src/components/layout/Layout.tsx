import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { Background } from './Background';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="antialiased text-neutral-100" style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, Apple Color Emoji, Segoe UI Emoji' }}>
      <Background />
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
};

export { Layout };
