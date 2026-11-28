import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/better-auth/auth";

export const runtime = "nodejs";

export const { GET, POST } = toNextJsHandler(async (request) => {
  const auth = await getAuth();
  return auth.handler(request);
});
