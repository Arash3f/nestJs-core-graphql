import { NestFactory } from "@nestjs/core"
import type { NestFastifyApplication } from "@nestjs/platform-fastify"
import { AppModule } from "@src/app.module"
import { configureApp, createHttpAdapter } from "@src/app.setup"

declare const module: {
  hot?: { accept(): void; dispose(callback: () => Promise<void>): void }
}

async function bootstrap() {
  const app = await NestFactory.create<NestFastifyApplication>(AppModule, createHttpAdapter())
  const config = configureApp(app)
  app.enableShutdownHooks()
  await app.listen(config.serverPort, config.serverAddress)

  if (module.hot) {
    module.hot.accept()
    module.hot.dispose(() => app.close())
  }
}

void bootstrap()
