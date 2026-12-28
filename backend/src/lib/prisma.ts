import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import { PrismaClient } from '../generated/prisma/client.js'
import { env } from '../config/env.js'

let client: PrismaClient | undefined
export function getPrisma() {
  if (!env.DATABASE_URL) throw new Error('DATABASE_URL is missing')
  client ??= new PrismaClient({ adapter: new PrismaMariaDb(env.DATABASE_URL) })
  return client
}
export async function checkDatabase() {
  await getPrisma().$queryRaw`SELECT 1`
}
export async function disconnectDatabase() {
  await client?.$disconnect()
}
