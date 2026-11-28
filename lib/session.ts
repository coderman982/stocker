import { cookies, headers } from "next/headers";
import { getAuth } from "@/lib/better-auth/auth";
import { GUEST_COOKIE } from "@/lib/constants";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  isGuest: boolean;
};

const GUEST_USER: SessionUser = {
  id: "guest",
  name: "Guest",
  email: "guest@stocker.local",
  isGuest: true,
};

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();

  if (cookieStore.get(GUEST_COOKIE)?.value === "1") return GUEST_USER;

  const requestHeaders = await headers();

  try {
    const auth = await getAuth();
    const session = await auth.api.getSession({ headers: requestHeaders });

    if (!session?.user) return null;

    return {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      isGuest: false,
    };
  } catch (error) {
    console.error("Unable to resolve session", error);
    return null;
  }
}
