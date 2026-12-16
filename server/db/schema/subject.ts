import { int, snakeCase, text } from "drizzle-orm/sqlite-core";

export const subject = snakeCase.table("subject", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  icon: text().notNull(),
  description: text(),
  link: text().notNull(),
  createdAt: int().notNull().$default(() => Date.now()),
  updatedAt: int().notNull().$default(() => Date.now()).$onUpdate(() => Date.now()),
});
