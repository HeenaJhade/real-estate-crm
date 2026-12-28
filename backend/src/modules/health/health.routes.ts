import { Router } from 'express'

export function healthRouter(checkDatabase: () => Promise<void>) {
  const router = Router()
  router.get('/', (_req, res) => {
    res.json({ status: 'ok' })
  })
  router.get('/ready', async (req, res) => {
    try {
      await checkDatabase()
      res.json({ status: 'ready' })
    } catch {
      req.log.warn('Database readiness check failed')
      res.status(503).json({ status: 'unavailable' })
    }
  })
  return router
}
