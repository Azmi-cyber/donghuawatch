
import type { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import { consumeHandoff } from './appAuth';

export const authOptions: NextAuthOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID ?? '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET ?? '',
    }),
    // Hanya untuk aplikasi Android: menukar token sekali pakai dari Chrome menjadi sesi di WebView.
    CredentialsProvider({
      id: 'app-token',
      name: 'Aplikasi',
      credentials: { token: { type: 'text' }, verifier: { type: 'text' } },
      async authorize(credentials) {
        const u = await consumeHandoff(String(credentials?.token ?? ''), String(credentials?.verifier ?? ''));
        return u ? { id: u.email, email: u.email, name: u.name, image: u.image } : null;
      },
    }),
  ],

  session: {
    strategy: 'jwt',
  },

  secret: process.env.NEXTAUTH_SECRET,

  pages: {
    signIn: '/login',
  },

  debug: process.env.NODE_ENV === 'development',
};
