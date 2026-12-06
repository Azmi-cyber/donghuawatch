'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { usePremium } from '@/lib/usePremium';

// Skrip jaringan iklan. Akun Premium tidak memuatnya.
// Iklan berkala (popup 20 menit) ada di components/AdPopup.tsx.

// Halaman tanpa iklan
const NO_AD_PATHS = ['/premium', '/admin', '/support', '/app-login'];

export default function AdScripts() {
  const { ready, premium } = usePremium();
  const pathname = usePathname() ?? '';

  const blocked = NO_AD_PATHS.some((path) => pathname.startsWith(path));
  if (!ready || premium || blocked) return null;

  return (
    <>
      <Script
        id="ads-abscloud"
        src="https://abscloud.org/1/91f823fa9b82992fc85cf82de624c104"
        strategy="afterInteractive"
        data-cfasync="false"
      />

      <Script
        id="ads-bauval-14"
        src="https://bauval.org/14/4aa12f1a5af8bba91aaba5ab14574212"
        strategy="afterInteractive"
        data-cfasync="false"
      />
    </>
  );
}
