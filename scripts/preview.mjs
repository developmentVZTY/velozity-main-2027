// Serves the exported site in out/ the way a static host would: npm run preview [port]
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { createGzip } from "node:zlib";

const ROOT = fileURLToPath(new URL("../out", import.meta.url));
const PORT = Number(process.argv[2]) || 4173;
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".avif": "image/avif", ".ico": "image/x-icon", ".woff2": "font/woff2", ".mp4": "video/mp4", ".webm": "video/webm", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".md": "text/markdown; charset=utf-8" };
const isFile = (p) => existsSync(p) && statSync(p).isFile();

createServer((req, res) => {
  let path;
  try { path = normalize(decodeURIComponent(new URL(req.url, "http://localhost").pathname)); } catch { res.writeHead(400).end(); return; }
  let file = join(ROOT, path);
  if (path.endsWith("/")) file = join(file, "index.html");
  else if (!isFile(file) && isFile(join(file, "index.html"))) { res.writeHead(308, { Location: `${path}/` }).end(); return; }

  const found = file.startsWith(ROOT) && isFile(file);
  if (!found) file = join(ROOT, "404.html");
  const size = statSync(file).size, type = TYPES[extname(file)] ?? "application/octet-stream";
  // Browsers ask for video in ranges.
  const range = found && /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? "");
  if (range && Number(range[1]) < size) {
    const start = Number(range[1]), end = Math.min(Number(range[2] || size - 1), size - 1);
    res.writeHead(206, { "Content-Type": type, "Content-Length": end - start + 1, "Content-Range": `bytes ${start}-${end}/${size}`, "Accept-Ranges": "bytes" });
    createReadStream(file, { start, end }).pipe(res);
    return;
  }
  if (/text|javascript|json|svg|xml/.test(type) && /gzip/.test(req.headers["accept-encoding"] ?? "")) {
    res.writeHead(found ? 200 : 404, { "Content-Type": type, "Content-Encoding": "gzip", Vary: "Accept-Encoding" });
    createReadStream(file).pipe(createGzip()).pipe(res);
    return;
  }
  res.writeHead(found ? 200 : 404, { "Content-Type": type, "Content-Length": size, "Accept-Ranges": "bytes" });
  createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`Preview: http://localhost:${PORT}`));
