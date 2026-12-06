'use client';
import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';
import { Loader2, ShieldAlert } from 'lucide-react';

// Dibuka oleh aplikasi di dalam WebView: menukar token sekali pakai menjadi sesi login.
function Inner() {
  const sp = useSearchParams();
  const token = sp.get('token') ?? '';
  const verifier = sp.get('v') ?? '';
  const ran = useRef(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (ran.current) return; // token hanya bisa dipakai sekali
    ran.current = true;
    signIn('app-token', { token, verifier, redirect: false })
      .then((r) => {
        if (r?.ok && !r.error) window.location.replace('/');
        else setFailed(true);
      })
      .catch(() => setFailed(true));
  }, [token, verifier]);

  return (
    <div className="container-x grid min-h-[60vh] max-w-md place-items-center py-12 text-center">
      {failed ? (
        <div>
          <ShieldAlert size={40} className="mx-auto text-gold" />
          <h1 className="mt-3 font-heading text-xl font-bold">Login gagal</h1>
          <p className="mt-2 text-sm text-muted">Link login sudah kedaluwarsa atau sudah dipakai. Silakan login ulang dari aplikasi.</p>
          <a href="/" className="btn-secondary mt-5">Ke Beranda</a>
        </div>
      ) : (
        <div>
          <Loader2 size={36} className="mx-auto animate-spin text-gold" />
          <p className="mt-4 font-semibold">Menyelesaikan login…</p>
        </div>
      )}
    </div>
  );
}

export default function Page() {
  return <Suspense><Inner /></Suspense>;
}
