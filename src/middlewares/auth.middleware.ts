import { defineMiddleware } from "hono/handler";
import { HTTPException } from "hono/http-exception";
import { createRemoteJWKSet, jwtVerify } from "jose";

export type AuthEnv = {
  Bindings: Env;
  Variables: { userId: string };
};

let jwks: ReturnType<typeof createRemoteJWKSet> | undefined;

export const requireAuth = defineMiddleware<AuthEnv>(async (c, next) => {
  const header = c.req.header("Authorization");
  const token = header?.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    throw new HTTPException(401, { message: "Missing bearer token" });
  }

  const issuer = `${c.env.SUPABASE_URL}/auth/v1`;
  jwks ??= createRemoteJWKSet(new URL(`${issuer}/.well-known/jwks.json`));

  try {
    const { payload } = await jwtVerify(token, jwks, {
      issuer,
      audience: "authenticated",
    });
    c.set("userId", payload.sub!);
  } catch {
    throw new HTTPException(401, { message: "Invalid or expired token" });
  }

  await next();
});