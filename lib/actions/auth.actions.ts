'use server';

import { getAuth } from "@/lib/better-auth/auth";
import { inngest } from "@/lib/inngest/client";
import { GUEST_COOKIE } from "@/lib/constants";
import { cookies, headers } from "next/headers";
import { randomUUID } from "node:crypto";

const clearGuestCookie = async () => {
  const cookieStore = await cookies();
  cookieStore.delete(GUEST_COOKIE);
};

export const continueAsGuest = async () => {
  const cookieStore = await cookies();
  cookieStore.set(GUEST_COOKIE, `guest_${randomUUID()}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  return { success: true as const };
};

export const clearGuestSession = async () => {
  await clearGuestCookie();
  return { success: true as const };
};

export const signUpWithEmail = async ({
  email,
  password,
  fullName,
  country,
  investmentGoals,
  riskTolerance,
  preferredIndustry,
}: SignUpFormData) => {
  try {
    const auth = await getAuth();
    const response = await auth.api.signUpEmail({
      body: { email, password, name: fullName },
    });

    if (response) {
      try {
        await inngest.send({
          name: "app/user.created",
          data: {
            email,
            name: fullName,
            country,
            investmentGoals,
            riskTolerance,
            preferredIndustry,
          },
        });
      } catch (error) {
        console.error("Unable to queue welcome email", error);
      }
    }

    await clearGuestCookie();

    return { success: true, data: response };
  } catch (e) {
    console.error("Sign up failed", e);
    return { success: false, error: "Sign up failed" };
  }
};

export const signInWithEmail = async ({ email, password }: SignInFormData) => {
  try {
    const auth = await getAuth();
    const response = await auth.api.signInEmail({ body: { email, password } });

    await clearGuestCookie();

    return { success: true, data: response };
  } catch (e) {
    console.error("Sign in failed", e);
    return { success: false, error: "Invalid email or password" };
  }
};

export const signOut = async () => {
  const cookieStore = await cookies();
  const wasGuest = Boolean(cookieStore.get(GUEST_COOKIE)?.value);
  cookieStore.delete(GUEST_COOKIE);

  if (wasGuest) return { success: true };

  try {
    const auth = await getAuth();
    await auth.api.signOut({ headers: await headers() });
    return { success: true };
  } catch (e) {
    console.error("Sign out failed", e);
    return { success: false, error: "Sign out failed" };
  }
};
