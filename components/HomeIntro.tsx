import Link from 'next/link';

/**
 * Blok teks yang dirender di server (ikut masuk HTML awal), supaya Google langsung melihat
 * h1, deskripsi situs, dan tautan internal tanpa menunggu JavaScript memuat data beranda.
 */
export default function HomeIntro() {
  return (
    <section className="container-x pb-12" aria-labelledby="intro-title">
      <div className="card relative overflow-hidden p-5 sm:p-8"><div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-gold/10 blur-3xl" />
        <h1 id="intro-title" className="font-heading text-xl font-bold sm:text-2xl">
          Nonton Donghua Sub Indo Terbaru di DonghuaWatch
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          DonghuaWatch adalah katalog donghua (animasi China) subtitle Indonesia. Di sini kamu bisa
          mengecek episode terbaru, membaca sinopsis, melihat genre, dan menemukan donghua yang
          cocok dengan seleramu, dari yang masih <Link href="/ongoing" className="font-semibold text-gold hover:underline">ongoing</Link>{' '}
          sampai yang sudah <Link href="/completed" className="font-semibold text-gold hover:underline">completed</Link>.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Cek <Link href="/latest" className="font-semibold text-gold hover:underline">update terbaru</Link>,
          lihat <Link href="/schedule" className="font-semibold text-gold hover:underline">jadwal rilis per hari</Link>,
          jelajahi <Link href="/genre" className="font-semibold text-gold hover:underline">genre donghua</Link> seperti
          aksi, fantasi, dan kultivasi, atau cari judul lewat <Link href="/az-list" className="font-semibold text-gold hover:underline">daftar A-Z</Link>.
        </p>
      </div>
    </section>
  );
}
