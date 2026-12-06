import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { createHandoff, isChallenge } from '@/lib/appAuth';
import OpenApp from './OpenApp';

export const dynamic = 'force-dynamic';

// Tujuan callback Google di Chrome: buat token sekali pakai, lalu buka kembali aplikasi.
export default async function Page({ searchParams }: { searchParams: { c?: string } }) {
  const c = searchParams.c ?? '';
  if (!isChallenge(c)) redirect('/app-login');

  const session = await getServerSession(authOptions);
  const email = session?.user?.email;
  if (!email) redirect(`/app-login?c=${c}`);

  const token = await createHandoff(
    { email, name: session.user?.name ?? '', image: session.user?.image ?? '' },
    c,
  );
  return <OpenApp url={`donghuawatch://auth?token=${token}`} name={session.user?.name ?? email} />;
}
