'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export function MetaPixelPageView() {
  const pathname = usePathname();
  const previousPathname = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || pathname === previousPathname.current) return;

    if (previousPathname.current !== null) {
      if ('fbq' in window && typeof window.fbq === 'function') {
        window.fbq('track', 'PageView');
      } else {
        console.error('Meta Pixel is not available to track the page view.');
      }
    }

    previousPathname.current = pathname;
  }, [pathname]);

  return null;
}
