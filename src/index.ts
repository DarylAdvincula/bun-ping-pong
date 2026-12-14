import { Hono } from "hono";
import { logger } from "hono/logger";
import { cors } from "hono/cors";
import ping from "./modules/ping/ping.route";
import pong from "./modules/pong/pong.route";
import { HTTPException } from "hono/http-exception";

const app = new Hono();

app.use("*", logger());
app.use("*", cors());

app.route("/ping", ping);
app.route("/pong", pong);

app.notFound(c => c.json({ error: "Not Found" }, 404));
app.onError((err, c) => {
  let errorResponse = {
    success: false,
    message: "Internal Server Error"
  };

  if (err instanceof HTTPException)
    return c.json({ ...errorResponse, message: err.message }, err.status);

  console.error(err);
  return c.json(errorResponse, 500);
});

export default app;