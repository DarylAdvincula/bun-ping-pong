import { Hono } from "hono";

const ping = new Hono();

ping.get("/", c => c.json({
  message: "pong",
  timestamp: new Date().toISOString()
}));

export default ping;