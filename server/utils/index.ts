import type { RequestInfo, RequestInit } from "undici";

import { createClient } from "@libsql/client";
import env from "~~/shared/types/env";
import { drizzle } from "drizzle-orm/libsql";
import { Agent, EnvHttpProxyAgent, fetch as undiciFetch } from "undici";

const proxyDispatcher = new EnvHttpProxyAgent();
const directDispatcher = new Agent();

const client = createClient({
  url: env.TURSO_DATABASE_URL, // http://127.0.0.1:8080
  authToken: env.TURSO_AUTH_TOKEN,
  fetch: (input: RequestInfo, init: RequestInit | undefined) => {
    const urlStr = input instanceof Request ? input.url : String(input);
    const isLocal = urlStr.includes("127.0.0.1") || urlStr.includes("localhost");
    const dispatcher = isLocal ? directDispatcher : proxyDispatcher;

    if (input instanceof Request) {
      return undiciFetch(input.url, {
        method: input.method,
        headers: input.headers,
        body: input.body,
        duplex: "half",
        ...init,
        dispatcher,
      });
    }

    return undiciFetch(input, { ...init, dispatcher });
  },
});

const db = drizzle({ client });

export default db;
