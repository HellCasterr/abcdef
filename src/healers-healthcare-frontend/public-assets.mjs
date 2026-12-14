import { cpSync } from "node:fs"
import { resolve } from "node:path"

// Keep old design exports available to developers without uploading them to ICP.
// Match only known retired files. New public assets and .ic-assets.json5 ship by default.
const designExports = new Set([
  "wavyBg.png", "webgl3.jpg", "webglBG.png", "bg2.png", "bg9.png",
  "room-dark.png", "room-light.png", "dnaImg.png", "dna2.png", "grainyBg.png",
  "gradient copy.png", "gradient9 copy.png", "gradientBG2.png", "mesh-gradient.png",
  "rotateit2.jpg", "loginImg.png", "loginImg2.png", "Saly-35.png",
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10, 13, 14].map(n => `gradient${n}.png`),
])

export function publishAsset(path) {
  return !designExports.has(path) && !/(:Zone\.Identifier|\.zip$)/i.test(path)
}

export function publicAssets() {
  return {
    name: "healers-public-assets",
    apply: "build",
    writeBundle({ dir }) {
      const source = resolve("public")
      cpSync(source, dir, {
        recursive: true,
        filter: path => path === source || publishAsset(path.slice(source.length + 1)),
      })
    },
  }
}
