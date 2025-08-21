import { createApp } from '../builder'
const app = createApp()

app.get('/', (c) => {
  return c.render(<h1>Hello</h1>)
})

export default app
