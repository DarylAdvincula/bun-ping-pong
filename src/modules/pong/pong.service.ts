import type { PongCreateDto, PongDto, PongUpdateDto } from "./pong.dto";
import type { DrizzleD1Database } from "drizzle-orm/d1";
import { Pongs } from "./pong.db.schema";
import { desc, eq } from "drizzle-orm";
import { HTTPException } from "hono/http-exception";

export async function findPong(db: DrizzleD1Database, id: number): Promise<PongDto> {
  const [row] = await db.select().from(Pongs).where(eq(Pongs.id, id)).limit(1);
  
  if (!row)
    throw new HTTPException(404, { message: "Pong not found." });

  return row;
}

export async function findAllPongs(db: DrizzleD1Database): Promise<PongDto[]> {
  return await db.select().from(Pongs).orderBy(desc(Pongs.id)).limit(20);
}

export async function createPong(db: DrizzleD1Database, createDto: PongCreateDto): Promise<PongDto> {
  const [row] = await db.insert(Pongs).values(createDto).returning();
  return row;
}

export async function updatePong(db: DrizzleD1Database, id: number, updateDto: PongUpdateDto): Promise<PongDto> {
  const [row] = await db.update(Pongs).set(updateDto).where(eq(Pongs.id, id)).returning();

  if (!row)
    throw new HTTPException(404, { message: "Pong not found." });

  return row;
}

export async function deletePong(db: DrizzleD1Database, id: number): Promise<PongDto> {
  const [row] = await db.delete(Pongs).where(eq(Pongs.id, id)).returning();

  if (!row)
    throw new HTTPException(404, { message: "Pong not found." });

  return row;
}