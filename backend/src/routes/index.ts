import { Router } from 'express'
import { healthRouter } from '../modules/health/health.routes.js'

export function apiRouter(checkDatabase: () => Promise<void>) {
  const router = Router()
  router.use('/health', healthRouter(checkDatabase))
  return router
}
