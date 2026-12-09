import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const inputDir = path.resolve("assets/raw");
const outputDir = path.resolve("public/images");
await mkdir(outputDir, { recursive: true });

const files = (await readdir(inputDir)).filter((name) => /\.(jpe?g|png)$/i.test(name));
for (const file of files) {
  const base = file.replace(/\.(jpe?g|png)$/i, "");
  const widths = base.startsWith("p-") ? [480, 800] : [800, 1600];
  for (const width of widths) {
    const dest = path.join(outputDir, `${base}-${width}.webp`);
    await sharp(path.join(inputDir, file))
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(dest);
    console.log(dest);
  }
}
