import { Hono } from 'hono'
import { renderer } from './renderer'

export function createApp() {
  const app = new Hono()

  app.use(renderer)

  return app
}

