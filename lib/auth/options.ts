import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { PrismaAdapter } from '@next-auth/prisma-adapter';
import { prisma } from '@/lib/prisma';
import crypto from 'node:crypto';

function hashPassword(password: string) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

const adapter = prisma ? PrismaAdapter(prisma) : undefined;

export const authOptions: NextAuthOptions = {
  adapter,
  session: {
    strategy: 'jwt'
  },
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials.password) {
          return null;
        }
        if (!prisma) {
          return null;
        }
        const user = await prisma.user.findUnique({
          where: { email: credentials.email }
        });
        if (!user || !user.passwordHash) return null;
        const hashed = hashPassword(credentials.password);
        if (hashed !== user.passwordHash) return null;
        return {
          id: user.id,
          email: user.email,
          name: user.name ?? 'examOra learner'
        };
      }
    })
  ],
  pages: {
    signIn: '/onboarding'
  }
};
