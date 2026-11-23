import {
  inferAdditionalFields,
  customSessionClient,
  phoneNumberClient,
  twoFactorClient,
} from "better-auth/client/plugins";
import { createAuthClient } from "better-auth/react";
import type { auth } from "./auth";

const authClient = createAuthClient({
  baseURL: typeof window !== "undefined" ? undefined : process.env.BETTER_AUTH_URL,
  plugins: [
    inferAdditionalFields<typeof auth>(),

    customSessionClient<typeof auth>(),
    phoneNumberClient(),

    twoFactorClient(),
  ],
});

export { authClient };

export const {
  signIn,
  signUp,
  signOut,
  useSession,
  sendVerificationEmail,
  requestPasswordReset,
  resetPassword,
  updateUser,
  twoFactor,
} = authClient;
