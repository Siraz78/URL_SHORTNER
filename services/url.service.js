import { db } from "../db/index.js";
import { urlsTable } from "../models/index.js";
import { nanoid } from "nanoid";

export async function createShortUrl({ url, code, userId }) {
  const shortCode = (code && typeof code === "string" && code.trim().length > 0)
    ? code.trim()
    : nanoid(6);

  const [result] = await db
    .insert(urlsTable)
    .values({
      shortCode,
      targetURL: url,
      userId,
    })
    .returning({
      id: urlsTable.id,
      shortCode: urlsTable.shortCode,
      targetURL: urlsTable.targetURL,
      createdAt: urlsTable.createdAt,
    });

  return result;
}
