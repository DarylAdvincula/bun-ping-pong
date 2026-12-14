import type { PongCreateDto, PongDto } from "./pong.dto";
import type { DrizzleD1Database } from "drizzle-orm/d1";
import { Pongs } from "./pong.db.schema";
import { desc, eq } from "drizzle-orm";

export async function findPong(db: DrizzleD1Database, id: number): Promise<PongDto | null> {
  const [row] = await db.select().from(Pongs).where(eq(Pongs.id, id)).limit(1);
  return row;
}

export async function findAllPongs(db: DrizzleD1Database): Promise<PongDto[]> {
  return await db.select().from(Pongs).orderBy(desc(Pongs.id)).limit(20);
}

export async function createPong(db: DrizzleD1Database, createDto: PongCreateDto): Promise<PongDto> {
  const [row] = await db.insert(Pongs).values(createDto).returning();
  return row;
}