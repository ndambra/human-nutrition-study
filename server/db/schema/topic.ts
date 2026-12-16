import { int, snakeCase, text } from "drizzle-orm/sqlite-core";

import { topicGroup } from "./topic-group";

export const topic = snakeCase.table("topic", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  icon: text().notNull(),
  description: text(),
  link: text().notNull(),
  topicGroupId: int().notNull().references(() => topicGroup.id),
  createdAt: int().notNull().$default(() => Date.now()),
  updatedAt: int().notNull().$default(() => Date.now()).$onUpdate(() => Date.now()),
});
