import { cookies, headers } from "next/headers";
import { getAuth } from "@/lib/better-auth/auth";
import { GUEST_COOKIE } from "@/lib/constants";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  isGuest: boolean;
};

const GUEST_ID_PREFIX = "guest_";
const GUEST_ID_PATTERN = /^[A-Za-z0-9_-]{1,96}$/;

function getGuestId(value?: string) {
  if (!value) return null;

  const id = value.startsWith(GUEST_ID_PREFIX)
    ? value
    : `${GUEST_ID_PREFIX}${value}`;
  const suffix = id.slice(GUEST_ID_PREFIX.length);

  return GUEST_ID_PATTERN.test(suffix) ? id : null;
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const guestId = getGuestId(cookieStore.get(GUEST_COOKIE)?.value);

  if (guestId) {
    return {
      id: guestId,
      name: "Guest",
      email: "guest@stocker.local",
      isGuest: true,
    };
  }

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
