import { createApp } from '../builder'
const app = createApp()

app.get('/hello', (c) => {
  return c.json({
    message: 'Hello, World!'
  })
})

export default app
