import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { pinoHttp } from 'pino-http'
import { env } from './config/env.js'
import { logger } from './lib/logger.js'
import { checkDatabase } from './lib/prisma.js'
import { apiRouter } from './routes/index.js'
import { errorHandler, notFound } from './middleware/errors.js'

export function createApp(probe = checkDatabase) {
  const app = express()
  app.disable('x-powered-by')
  app.use(
    pinoHttp({
      logger,
      quietReqLogger: true,
      quietResLogger: true,
      serializers: { req: (req) => ({ id: req.id, method: req.method }) },
    }),
  )
  app.use(helmet())
  app.use(cors({ origin: env.CLIENT_ORIGIN }))
  app.use(express.json({ limit: '1mb' }))
  app.use('/api/v1', apiRouter(probe))
  app.use(notFound, errorHandler)
  return app
}
