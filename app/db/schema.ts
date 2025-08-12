import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import crypto from "crypto";

const key = () => {
  return crypto.randomBytes(5).toString();
};

export const user = sqliteTable("users", {
  id: text()
    .primaryKey()
    .$defaultFn(() => key()),
  username: text().notNull(),
});

export const userSubscription = sqliteTable("user_subscriptions", {
  id: text()
    .primaryKey()
    .$defaultFn(() => key()),
  userId: text()
    .notNull()
    .references(() => user.id),
  guildId: text().notNull(),
  isActive: integer({ mode: "boolean" }).default(true),
  paid: integer({ mode: "boolean" }).default(true),
});

export type User = typeof user.$inferSelect;
export type UserSubscription = typeof userSubscription.$inferSelect;
