import { createApp } from './app.js'
import { env } from './config/env.js'
import { logger } from './lib/logger.js'
import { disconnectDatabase } from './lib/prisma.js'

const server = createApp().listen(env.PORT, () => {
  logger.info({ port: env.PORT }, 'CRM API listening')
  if (!env.DATABASE_URL) logger.warn('Set DATABASE_URL in .env to enable MySQL')
})

function shutdown() {
  server.close(async (error) => {
    try {
      await disconnectDatabase()
      if (error) throw error
    } catch {
      logger.error('Shutdown failed')
      process.exitCode = 1
    }
  })
}
process.once('SIGINT', shutdown)
process.once('SIGTERM', shutdown)
