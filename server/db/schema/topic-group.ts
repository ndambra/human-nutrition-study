import { int, snakeCase, text } from "drizzle-orm/sqlite-core";

import { subject } from "./subject";

export const topicGroup = snakeCase.table("topicGroup", {
  id: int().primaryKey({ autoIncrement: true }),
  title: text().notNull(),
  description: text(),
  subjectId: int().notNull().references(() => subject.id),
  createdAt: int().notNull().$default(() => Date.now()),
  updatedAt: int().notNull().$default(() => Date.now()).$onUpdate(() => Date.now()),
});
