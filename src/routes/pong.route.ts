import { Hono } from "hono";
import { validate } from "../middlewares/validate.middleware";
import { PongSchema } from "../schemas/pong.schema";

const pong = new Hono();

pong.post("/", validate(PongSchema), c => {
  const { message } = c.req.valid("json");
  return c.json({
    message: "ping",
    echo: message,
  }, 201);
});

export default pong;