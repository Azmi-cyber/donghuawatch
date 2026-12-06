'use client';
import { ReactNode, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { SessionProvider } from 'next-auth/react';
import { Toaster } from 'sonner';
import { AppProvider } from '@/lib/context';
import SearchModal from './SearchModal';
import AdScripts from './AdScripts';
import AdPopup from './AdPopup';
import AdblockWall from './AdblockWall';
import PwaRegister from './PwaRegister';
import VisitorTracker from './VisitorTracker';

function ScrollTop() {
  const pathname = usePathname();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);
  return null;
}

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <SessionProvider>
      <AppProvider>
        {children}
        <SearchModal />
        <ScrollTop />
        <AdScripts />
        <AdPopup />
        <AdblockWall />
        <PwaRegister />
        <VisitorTracker />
        <Toaster
          theme="dark"
          position="bottom-center"
          toastOptions={{
            style: {
              background: '#15151a',
              border: '1px solid #2a2a33',
              boxShadow: '0 14px 40px rgba(0,0,0,.55)',
              color: '#ececee',
              fontWeight: 600,
              borderRadius: 14,
            },
          }}
        />
      </AppProvider>
    </SessionProvider>
  );
}
