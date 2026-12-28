import 'dotenv/config'
import { z } from 'zod'
const schema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  CLIENT_ORIGIN: z.url({ protocol: /^https?$/ }).default('http://localhost:5173'),
  LOG_LEVEL: z.enum(['silent', 'error', 'warn', 'info', 'debug']).default('info'),
  DATABASE_URL: z.url({ protocol: /^mysql$/ }).optional(),
})
export const env = schema.parse(process.env)
