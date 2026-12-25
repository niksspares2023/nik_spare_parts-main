import { betterAuth, type BetterAuthOptions } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
import { nextCookies } from "better-auth/next-js";
import { customSession, phoneNumber, twoFactor } from "better-auth/plugins";
import {
  sendResetPasswordEmail,
  sendVerificationEmail,
} from "@/actions/resend";

import bcrypt from "bcryptjs";
import { headers } from "next/headers";

async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

async function verifyPassword(data: { password: string; hash: string }) {
  return bcrypt.compare(data.password, data.hash);
}

const options = {
  secret: process.env.BETTER_AUTH_SECRET!,

  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  emailVerification: {
    sendOnSignUp: true,
    expiresIn: 60 * 60, // 1 hour
    autoSignInAfterVerification: false,
    sendVerificationEmail: async ({ user, url }) => {
      const link = new URL(url);
      link.searchParams.set("callbackURL", "/auth/verify");

      await sendVerificationEmail({
        props: {
          to: user.email,
          subject: "Verify your email",
          meta: {
            description: "Click the button below to verify your email",
            link: link.toString(),
            companyName: "Nikspares",
            logoUrl: `https://i3n2q6oio4.ufs.sh/f/9RRQAuF85BqhkcN2vz54in16hDwX0LQcJfqCbsAtogY3y9ZO`,
            buttonText: "Verify email",
          },
        },
      });
    },
  },

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    autoSignIn: false,
    password: {
      hash: hashPassword,
      verify: verifyPassword,
    },
    requireEmailVerification: true,
    sendResetPassword: async ({ user, url }) => {
      await sendResetPasswordEmail({
        props: {
          to: user.email,
          subject: "Reset your password",
          meta: {
            description: "Please click the link below to reset your password.",
            link: String(url),
            companyName: "Nikspares",
            logoUrl: `https://i3n2q6oio4.ufs.sh/f/9RRQAuF85BqhkcN2vz54in16hDwX0LQcJfqCbsAtogY3y9ZO`,
            buttonText: "Reset password",
          },
        },
      });
    },
  },

  // socialProviders: {
  //   google: {
  //     clientId: process.env.GOOGLE_CLIENT_ID!,
  //     clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
  //   },
  // },

  plugins: [
    phoneNumber({
      // Dev/testing only: OTP is logged to the terminal.
      // For production, replace this with an SMS provider (e.g. Twilio, AWS SNS,
      // Vonage). Do not await sendOTP — fire-and-forget to avoid timing attacks.
      //
      // Example (Twilio):
      // sendOTP: ({ phoneNumber, code }) => {
      //   twilioClient.messages.create({
      //     body: `Your verification code is ${code}`,
      //     from: process.env.TWILIO_PHONE_NUMBER,
      //     to: phoneNumber,
      //   });
      // },
      sendOTP: ({ phoneNumber, code }) => {
        console.log(`[phone-otp] ${phoneNumber}: ${code}`);
      },
      signUpOnVerification: {
        getTempEmail: (phoneNumber) =>
          `${phoneNumber.replace(/\D/g, "")}@phone.local`,
        getTempName: (phoneNumber) => phoneNumber,
      },
    }),
    twoFactor({
      issuer: "shrey",
    }),
  ],

  session: {
    expiresIn: 24 * 60 * 60, // 1 day
    cookieCache: {
      enabled: true,
      maxAge: 5 * 60, // 5 minutes
    },
  },

  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          const ADMIN_EMAILS = process.env.ADMIN_EMAILS?.split(";");

          if (ADMIN_EMAILS?.includes(user.email)) {
            return { data: { ...user, role: "SUPERADMIN", hasAccess: true } };
          }

          return { data: user };
        },
      },
    },
  },

  user: {
    additionalFields: {
      role: {
        type: ["SUPERADMIN", "ADMIN", "USER"],
        input: false,
      },

      hasAccess: {
        type: "boolean",
        input: false,
      },
    },
  },

  account: {
    accountLinking: {
      enabled: false,
    },
  },
} satisfies BetterAuthOptions;

export const auth = betterAuth({
  ...options,
  plugins: [
    ...options.plugins,
    customSession(async ({ user, session }) => {
      return {
        session: {
          expiresAt: session.expiresAt,
          token: session.token,
          userAgent: session.userAgent,
          ipAddress: session.ipAddress,
        },
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          image: user.image,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
          role: user.role,
          hasAccess: user.hasAccess,
          phoneNumber: user.phoneNumber,
          giraffeFact: "Hey shrey this side!",
        },
      };
    }, options),
    nextCookies(),
  ],
});

export const Session = async () => {
  const requestHeaders = await headers();
  try {
    return await auth.api.getSession({
      headers: requestHeaders,
    });
  } catch (error) {
    console.error("Session error:", error);
    return null;
  }
};
