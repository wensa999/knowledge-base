import { promises as fs } from "fs";
import { gzip, brotliCompress } from "zlib";
import { promisify } from "util";
import fg from "fast-glob";

const gzipAsync = promisify(gzip);
const brotliCompressAsync = promisify(brotliCompress);

async function compressFiles() {
  try {
    // 使用 fast-glob 直接获取所有 HTML 文件的路径
    const files = await fg("./.vitepress/dist/**/*.html", { onlyFiles: true });
    const totalFiles = files.length;
    let currentFile = 0;
    console.log("🌈" + "\x1B[32m Compressing start...\x1B[0m");
    const startTime = Date.now();
    for (const file of files) {
      currentFile++;
      const progress = ((currentFile / totalFiles) * 100).toFixed(2);
      const content = await fs.readFile(file);
      // Gzip
      const gzipped = await gzipAsync(content);
      await fs.writeFile(`${file}.gz`, gzipped);
      // Brotli
      const brotlied = await brotliCompressAsync(content);
      await fs.writeFile(`${file}.br`, brotlied);
      console.log("⚡️" + `\x1B[32m Progress: ${progress}% ${file}\x1B[0m`);
    }
    const endTime = Date.now();
    const duration = (endTime - startTime) / 1000;
    console.log("🚀" + `\x1B[32m Compression complete, Took: ${duration.toFixed(2)} s.\x1B[0m`);
  } catch (error) {
    console.error("Error during compression:", error);
  }
}

compressFiles();