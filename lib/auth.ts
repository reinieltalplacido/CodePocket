import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from '@/lib/prisma';
import { saveDevResetPreview } from '@/lib/dev-reset-preview';

const getBaseURL = () => {
  const isVercel = Boolean(process.env.VERCEL);

  if (process.env.BETTER_AUTH_URL && (!isVercel || !process.env.BETTER_AUTH_URL.includes('localhost'))) {
    return process.env.BETTER_AUTH_URL;
  }
  if (process.env.NEXT_PUBLIC_APP_URL && (!isVercel || !process.env.NEXT_PUBLIC_APP_URL.includes('localhost'))) {
    return process.env.NEXT_PUBLIC_APP_URL;
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  if (isVercel) {
    return 'https://code-pocket.vercel.app';
  }
  return 'http://localhost:3000';
};

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'postgresql',
  }),
  secret: process.env.BETTER_AUTH_SECRET || 'codepocket_better_auth_secret_secure_key_2026_99x',
  baseURL: getBaseURL(),
  trustedOrigins: [
    'https://code-pocket.vercel.app',
    'http://localhost:3000',
  ],
  emailAndPassword: {
    enabled: true,
    resetPasswordTokenExpiresIn: 3600,
    async sendResetPassword({ user, url }) {
      if (process.env.RESEND_API_KEY) {
        const from = process.env.EMAIL_FROM || 'CodePocket <onboarding@resend.dev>';
        const res = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from,
            to: user.email,
            subject: 'Reset your CodePocket password',
            html: `<p>Click the link below to reset your CodePocket password:</p><p><a href="${url}">${url}</a></p><p>This link expires in 1 hour.</p>`,
          }),
        });

        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Failed to send reset email: ${errorText}`);
        }
        return;
      }

      if (process.env.NODE_ENV !== 'production') {
        saveDevResetPreview(user.email, url);
        console.info(`[CodePocket Auth] Password reset link for ${user.email}: ${url}`);
      } else {
        console.warn('[CodePocket Auth] RESEND_API_KEY is missing; reset password email was not sent.');
      }
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID || '',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
      enabled: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET),
      prompt: 'select_account',
      accessType: 'offline',
    },
  },
  user: {
    additionalFields: {
      username: {
        type: 'string',
        required: false,
      },
      bio: {
        type: 'string',
        required: false,
      },
    },
  },
});
