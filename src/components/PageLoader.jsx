import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function PageLoader() {
  const [routeLoading, setRouteLoading] = useState(false);
  const location = useLocation();

  // Slim top bar on route transitions
  useEffect(() => {
    setRouteLoading(true);
    const timer = setTimeout(() => setRouteLoading(false), 280);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <>
      {/* Slim top progress bar on page navigation */}
      {routeLoading && (
        <div className="fixed top-0 left-0 right-0 z-[9998] h-[3px] pointer-events-none overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#008cf0] via-emerald-400 to-[#008cf0] animate-pulse w-full" />
        </div>
      )}
    </>
  );
}
