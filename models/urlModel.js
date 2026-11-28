// schema

import {uuid, varchar, text, pgTable, timestamp} from  "drizzle-orm/pg-core";
import {usersTable} from "./usersModel.js";
export const urlsTable = pgTable("urls", {
  id: uuid().primaryKey().defaultRandom(),
  shortCode: varchar("short_code", { length: 155 }).notNull().unique(),
  targetURL: text("target_url").notNull(),
  userId: uuid("user_id").references(() => usersTable.id),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});