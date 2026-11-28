import { headers } from "next/headers";
import { getAuth } from "@/lib/better-auth/auth";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
};

export async function getSessionUser(): Promise<SessionUser | null> {
  const requestHeaders = await headers();

  try {
    const auth = await getAuth();
    const session = await auth.api.getSession({ headers: requestHeaders });

    if (!session?.user) return null;

    return {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
    };
  } catch (error) {
    console.error("Unable to resolve session", error);
    return null;
  }
}
