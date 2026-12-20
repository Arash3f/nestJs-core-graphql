import { ValidationPipe } from "@nestjs/common"
import { JwtService } from "@nestjs/jwt"
import type { NestFastifyApplication } from "@nestjs/platform-fastify"
import { CoreExceptionFilter } from "@src/common/filters/core-exception.filter"
import { TokenGuard } from "@src/common/guards/token.guard"
import { EnvConfigService } from "@src/modules/config/env-config.service"
import { EnvType } from "@src/modules/config/types/config.type"
import { FastifyAdapter } from "@nestjs/platform-fastify"

export function createHttpAdapter() {
  return new FastifyAdapter({ trustProxy: (_address, hop) => hop === 0 })
}

export function configureApp(app: NestFastifyApplication) {
  const configService = app.get(EnvConfigService)
  setupGlobalValidation(app, configService)
  setupCors(app, configService)
  setupLogger(app, configService)
  setupGlobalGuard(app)
  return configService
}

/**
 * Configures NestJS logger levels based on the runtime environment.
 *
 * @param app - NestJS application instance.
 * @param configService - Configuration provider.
 *
 * @remarks
 * - Development: enables detailed logs.
 * - Other environments: restricts output to warnings/errors.
 */
function setupLogger(app: NestFastifyApplication, configService: EnvConfigService) {
  app.useLogger(
    configService.nodeEnv === EnvType.Development
      ? ["log", "debug", "error", "verbose", "warn"]
      : ["error", "warn"],
  )
}

/**
 * Enables Cross-Origin Resource Sharing (CORS).
 *
 * @param app - NestJS application instance.
 * @param configService - Configuration provider.
 */
function setupCors(app: NestFastifyApplication, configService: EnvConfigService) {
  const origins = configService.corsOrigins

  if (origins.length === 1 && origins[0] === "*") {
    app.enableCors()
    return
  }

  app.enableCors({ origin: origins, credentials: true })
}

/**
 * Applies global validation pipeline and exception filter.
 *
 * @param app - NestJS application instance.
 * @param configService - Configuration provider.
 *
 * @remarks
 * - `transform: true` converts input payloads to DTO instances/types.
 * - `whitelist: true` removes unknown properties not present on the DTO.
 */
function setupGlobalValidation(app: NestFastifyApplication, configService: EnvConfigService) {
  app.useGlobalFilters(new CoreExceptionFilter(configService))
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  )
}

/**
 * Configures and registers global guards for the NestJS application.
 *
 * @description
 * This function sets up global guards that will be applied to all routes
 * across the entire application. Currently, it registers the `TokenGuard`
 * to handle JWT token validation and authentication for every incoming request.
 *
 * @param app - The NestJS Fastify application instance
 *
 * @see {@link TokenGuard} - The guard being registered globally
 */
function setupGlobalGuard(app: NestFastifyApplication) {
  const jwtService = app.get(JwtService)
  app.useGlobalGuards(new TokenGuard(jwtService))
}
