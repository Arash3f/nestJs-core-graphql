import { readdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

import { CLI } from "graphql-zeus/lib/CLIClass.js"

await CLI.execute({ _: ["schema.gql", "./tests/utils/graphql"], node: true })

const outputDir = join("tests", "utils", "graphql", "zeus")
for (const name of readdirSync(outputDir)) {
  if (!name.endsWith(".ts")) continue
  const filePath = join(outputDir, name)
  const raw = readFileSync(filePath, "utf8")
  let normalized = raw.replace(/\r\n/g, "\n").replace(/\r/g, "\n")
  if (!normalized.endsWith("\n")) {
    normalized += "\n"
  }
  if (normalized !== raw) {
    writeFileSync(filePath, normalized, "utf8")
  }
}
