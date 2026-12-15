import { Hono } from "hono";
import { validate } from "../../middlewares/validate.middleware";
import { PongCreateSchema, PongUpdateSchema } from "./pong.schema";
import { drizzle } from "drizzle-orm/d1";
import { createPong, deletePong, findAllPongs, findPong, updatePong } from "./pong.service";
import { requireAuth } from "../../middlewares/auth.middleware";
import type { AuthEnv } from "../../common/types.common";

const pong = new Hono<AuthEnv>();

pong.use("*", requireAuth);

pong.get("/", async c => {
  const result = await findAllPongs(drizzle(c.env.DB));
  return c.json(result, 200);
})

pong.post("/", validate(PongCreateSchema), async c => {
  const result = await createPong(drizzle(c.env.DB), c.req.valid("json"));
  return c.json(result, 201);
});

pong.get("/:id", async c => {
  const id = Number(c.req.param("id"));
  const result = await findPong(drizzle(c.env.DB), id);
  return c.json(result, 200);
});

pong.patch("/:id", validate(PongUpdateSchema), async c => {
  const id = Number(c.req.param("id"));
  const result = await updatePong(drizzle(c.env.DB), id, c.req.valid("json"));
  return c.json(result, 200);
});

pong.delete("/:id", async c => {
  const id = Number(c.req.param("id"));
  const result = await deletePong(drizzle(c.env.DB), id);
  return c.json(result, 200);
});

export default pong;
