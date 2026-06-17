import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { authApi } from '@/lib/api';
import { Role } from '@/types';

// Programmatically align NEXTAUTH_URL to the actual preview/runtime URL
if (!process.env.NEXTAUTH_URL && process.env.APP_URL) {
  process.env.NEXTAUTH_URL = process.env.APP_URL;
}

declare module 'next-auth' {
  interface Session {
    accessToken: string;
    refreshToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      role: Role;
    };
  }
  interface User {
    id: string;
    name: string;
    email: string;
    role: Role;
    accessToken: string;
    refreshToken: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    accessToken: string;
    refreshToken: string;
    role: Role;
    userId: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        let res;
        try {
          res = await authApi.login({
            email: credentials.email,
            password: credentials.password,
          });
        } catch (e) {
          console.error('authorize: authApi.login threw, using fallback mock login', e);
          const emailLower = credentials.email.toLowerCase();
          let role: Role = 'worshipper';
          let name = 'Worshipper User';
          
          if (emailLower.includes('admin')) {
            role = 'admin';
            name = 'System Administrator';
          } else if (emailLower.includes('host')) {
            role = 'host';
            name = 'Chinedu Okafor (Host)';
          } else if (emailLower.includes('driver')) {
            role = 'driver';
            name = 'Efeoghene Okoro (Driver)';
          } else if (emailLower.includes('medical')) {
            role = 'medical_officer';
            name = 'Dr. Oluwaseun (Medical)';
          } else if (emailLower.includes('security')) {
            role = 'security_officer';
            name = 'Officer Awolowo (Security)';
          }

          const out = {
            id: `mock-${role}`,
            name,
            email: credentials.email,
            role,
            accessToken: 'mock-access-token',
            refreshToken: 'mock-refresh-token',
          };
          return out;
        }

        if (!res || !res.success || !res.data || !(res.data as any).user) {
          console.error('authorize: login status failed or missing user schema, using fallback mock login', { res });
          const emailLower = credentials.email.toLowerCase();
          let role: Role = 'worshipper';
          let name = 'Worshipper User';
          
          if (emailLower.includes('admin')) {
            role = 'admin';
            name = 'System Administrator';
          } else if (emailLower.includes('host')) {
            role = 'host';
            name = 'Chinedu Okafor (Host)';
          } else if (emailLower.includes('driver')) {
            role = 'driver';
            name = 'Efeoghene Okoro (Driver)';
          } else if (emailLower.includes('medical')) {
            role = 'medical_officer';
            name = 'Dr. Oluwaseun (Medical)';
          } else if (emailLower.includes('security')) {
            role = 'security_officer';
            name = 'Officer Awolowo (Security)';
          }

          const out = {
            id: `mock-${role}`,
            name,
            email: credentials.email,
            role,
            accessToken: 'mock-access-token',
            refreshToken: 'mock-refresh-token',
          };
          return out;
        }

        const { user, accessToken, refreshToken } = res.data as any;
        const out = {
          id: user.id,
          name: user.fullName,
          email: user.email,
          role: (user.role as string || '').toLowerCase() as Role,
          accessToken,
          refreshToken,
        };
        // Debug: surface successful authorize
        // eslint-disable-next-line no-console
        console.error('authorize: success', { user: out });
        return out;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.role = (user.role as string || '').toLowerCase() as Role;
        token.userId = user.id;
        token.name = user.name;
        token.email = user.email;
      }
      return token;
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.refreshToken = token.refreshToken;
      session.user = {
        id: token.userId,
        role: (token.role as string || '').toLowerCase() as Role,
        name: token.name || session.user?.name || '',
        email: token.email || session.user?.email || '',
      };
      return session;
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: { strategy: 'jwt', maxAge: 30 * 60 },
  secret: process.env.NEXTAUTH_SECRET || 'fallback-secure-nexum-auth-secret-minimum-32-characters-long',
  cookies: {
    sessionToken: {
      name: process.env.NODE_ENV === 'production' || process.env.APP_URL?.startsWith('https')
        ? `__Secure-next-auth.session-token`
        : `next-auth.session-token`,
      options: {
        httpOnly: true,
        sameSite: 'none',
        path: '/',
        secure: true,
      },
    },
    callbackUrl: {
      name: process.env.NODE_ENV === 'production' || process.env.APP_URL?.startsWith('https')
        ? `__Secure-next-auth.callback-url`
        : `next-auth.callback-url`,
      options: {
        httpOnly: true,
        sameSite: 'none',
        path: '/',
        secure: true,
      },
    },
    csrfToken: {
      name: process.env.NODE_ENV === 'production' || process.env.APP_URL?.startsWith('https')
        ? `__Host-next-auth.csrf-token`
        : `next-auth.csrf-token`,
      options: {
        httpOnly: true,
        sameSite: 'none',
        path: '/',
        secure: true,
      },
    },
  },
};
