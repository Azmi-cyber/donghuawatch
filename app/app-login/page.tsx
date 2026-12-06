'use client';
import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { Loader2, ShieldAlert } from 'lucide-react';

// Dibuka dari aplikasi Android di Chrome. Langsung meneruskan ke login Google (pilih akun).
function Inner() {
  const c = useSearchParams().get('c') ?? '';
  const valid = /^[A-Za-z0-9_-]{43}$/.test(c);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!valid || started) return;
    setStarted(true);
    void signIn('google', { callbackUrl: `/app-login/done?c=${c}` }, { prompt: 'select_account' });
  }, [valid, c, started]);

  return (
    <div className="container-x grid min-h-[60vh] max-w-md place-items-center py-12 text-center">
      {valid ? (
        <div>
          <Loader2 size={36} className="mx-auto animate-spin text-gold" />
          <p className="mt-4 font-semibold">Mengalihkan ke login Google…</p>
        </div>
      ) : (
        <div>
          <ShieldAlert size={40} className="mx-auto text-gold" />
          <h1 className="mt-3 font-heading text-xl font-bold">Link tidak valid</h1>
          <p className="mt-2 text-sm text-muted">Halaman ini hanya bisa dibuka lewat tombol login di aplikasi DonghuaWatch.</p>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  return <Suspense><Inner /></Suspense>;
}
