'use client';
import { useEffect } from 'react';
import { CheckCircle2, Smartphone } from 'lucide-react';

export default function OpenApp({ url, name }: { url: string; name: string }) {
  // Coba buka aplikasi otomatis; tombol di bawah untuk jaga-jaga kalau Chrome memblokirnya.
  useEffect(() => {
    const t = setTimeout(() => { window.location.href = url; }, 400);
    return () => clearTimeout(t);
  }, [url]);

  return (
    <div className="container-x grid min-h-[60vh] max-w-md place-items-center py-12 text-center">
      <div className="card p-6 sm:p-8">
        <CheckCircle2 size={44} className="mx-auto text-gold" />
        <h1 className="mt-3 font-heading text-xl font-extrabold">Login berhasil</h1>
        <p className="mt-2 text-sm text-muted">Halo, {name}. Kembali ke aplikasi untuk melanjutkan.</p>
        <a href={url} className="btn-primary mt-6 w-full !py-3"><Smartphone size={18} /> Kembali ke Aplikasi</a>
      </div>
    </div>
  );
}
