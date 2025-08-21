import { createApp } from '../builder'
const app = createApp()

app.get('/hello', (c) => {
  return c.render(<h1>Hello, World!</h1>)
})

export default app
