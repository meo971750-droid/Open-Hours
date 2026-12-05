import React, { Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import App from './App.tsx';
import './index.css';

const PortfolioPage = React.lazy(() => import('./pages/portfolio/PortfolioPage.tsx'));

function RootSwitch() {
  const { pathname } = useLocation();
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/about-zuhayer') {
    return (
      <Suspense fallback={<div className="min-h-screen bg-[#F5F6F4]" />}>
        <PortfolioPage />
      </Suspense>
    );
  }
  return <App />;
}

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <RootSwitch />
    <Analytics />
  </BrowserRouter>
);

