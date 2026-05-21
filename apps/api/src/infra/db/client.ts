import knex from "knex";

import { env } from "@/config";

export const DATABASE_URL = `postgresql://${env.DB_USER}:${env.DB_PASSWORD}@${env.DB_HOST}:${env.DB_PORT}/${env.DB_NAME}`;

export const db = knex({
  client: "pg",
  connection: DATABASE_URL,
});
