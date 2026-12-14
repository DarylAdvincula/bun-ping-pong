import { Hono } from "hono";
import { validate } from "../../middlewares/validate.middleware";
import { PongSchema } from "./pong.schema";
import { drizzle } from "drizzle-orm/d1";
import { createPong, findAllPongs, findPong } from "./pong.service";
import { requireAuth, type AuthEnv } from "../../middlewares/auth.middleware";

const pong = new Hono<AuthEnv>();

pong.use("*", requireAuth);

pong.get("/", async c => {
  const result = await findAllPongs(drizzle(c.env.DB));
  return c.json(result, 200);
})

pong.post("/", validate(PongSchema), async c => {
  const result = await createPong(drizzle(c.env.DB), c.req.valid("json"));
  return c.json(result, 201);
});

pong.get("/:id", async c => {
  const id = Number(c.req.param("id"));
  const result = await findPong(drizzle(c.env.DB), id);
  return c.json(result, 200);
});

export default pong;