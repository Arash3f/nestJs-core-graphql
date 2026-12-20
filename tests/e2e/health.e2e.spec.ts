import { createE2eApp } from "./helpers/e2e-app"

describe("Health", () => {
  let baseUrl: string

  let close: (() => Promise<void>) | undefined

  afterAll(async () => {
    await close?.()
  })

  beforeAll(async () => {
    const ctx = await createE2eApp()
    close = ctx.close
    baseUrl = ctx.baseUrl
  })

  it("+ returns ok status without authentication", async () => {
    const response = await fetch(`${baseUrl}/health`)
    const data = (await response.json()) as {
      status: string
      database: string
      timestamp: string
    }

    expect(response.status).toBe(200)
    expect(data).toMatchObject({ status: "ok", database: "ok" })
    expect(typeof data.timestamp).toBe("string")
  })
})
