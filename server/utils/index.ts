import env from "~~/shared/types/env";
import { drizzle } from "drizzle-orm/libsql";

const db = drizzle({
  connection: {
    url: env.TURSO_DATABASE_URL,
    authToken: env.NODE_ENV === "development" ? undefined : env.TURSO_AUTH_TOKEN,
  },
});

export default db;
