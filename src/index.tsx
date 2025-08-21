import { createApp } from './builder'

const app = createApp()

const modules = import.meta.glob(['./routes/**/*.ts', './routes/**/*.tsx'], { eager: true })

for (const path in modules) {
  const module = modules[path] as any
  if (module.default) {
    app.route('/', module.default)
  }
}

export default app
