import type { ErrorRequestHandler, RequestHandler } from 'express'

export const notFound: RequestHandler = (_req, res) => {
  res.status(404).json({ error: 'Route not found' })
}
export const errorHandler: ErrorRequestHandler = (err: unknown, req, res, next) => {
  if (res.headersSent) return next(err)
  const status = typeof err === 'object' && err && 'status' in err ? err.status : 500
  if (typeof status === 'number' && Number.isInteger(status) && status >= 400 && status < 500) {
    res.status(status).json({ error: 'Invalid request' })
    return
  }
  req.log.error({ errorType: err instanceof Error ? err.name : 'Unknown' }, 'Request failed')
  res.status(500).json({ error: 'Internal server error' })
}
