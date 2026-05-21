import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(4000),
  DB_HOST: z.string().min(1),
  DB_USER: z.string().min(1),
  DB_PASSWORD: z.string().min(1),
  DB_NAME: z.string().min(1),
  DB_PORT: z.coerce.number().default(5432)
});

const result = envSchema.safeParse(process.env);

if (!result.success) {
  const errors = result.error.issues
    .map((issue) => `  ${issue.path.join(".")}: ${issue.message}`)
    .join("\n");
  console.error(
    `[config] Missing or invalid environment variables:\n${errors}`,
  );
  process.exit(1);
}

export const env = result.data;
