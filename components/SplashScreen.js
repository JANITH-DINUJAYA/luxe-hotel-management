'use client';

import { useEffect, useState } from 'react';

export default function SplashScreen() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHide(true);
    }, 3200); // longer premium feel

    return () => clearTimeout(timer);
  }, []);

  if (hide) return null;

  return (
    <div className="splash-screen">
      <div className="splash-logo">
        Luxe<span>Stay</span>
      </div>
      <div className="splash-glow" />
    </div>
  );
}