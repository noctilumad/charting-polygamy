// Serves the UI's static export (apps/ui/out) under the same basePath GitHub Pages uses.
// `serve` can't map a basePath onto a folder, and Next's own `next start` doesn't support `output: "export"`.
import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer } from "node:http"
import { extname, join, normalize } from "node:path"

const BASE_PATH = "/charting-polygamy"
const ROOT = new URL("../../apps/ui/out", import.meta.url).pathname
const PORT = Number(process.argv[2] ?? 3100)
const CONTENT_TYPES = {
    ".html": "text/html",
    ".js": "text/javascript",
    ".css": "text/css",
    ".csv": "text/csv",
    ".json": "application/json",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".txt": "text/plain",
    ".woff2": "font/woff2",
}

// "/chart/upload" -> out/chart/upload.html, "/" -> out/index.html
function findFile(urlPath) {
    const filePath = join(ROOT, normalize(urlPath))
    const candidates = [filePath, `${filePath}.html`, join(filePath, "index.html")]
    return candidates.find(candidate => existsSync(candidate) && statSync(candidate).isFile())
}

createServer((request, response) => {
    const { pathname } = new URL(request.url, "http://localhost")
    const file = pathname.startsWith(BASE_PATH) && findFile(decodeURIComponent(pathname.slice(BASE_PATH.length)))
    if (!file) {
        response.writeHead(404, { "Content-Type": "text/html" })
        createReadStream(join(ROOT, "404.html")).pipe(response)
        return
    }
    response.writeHead(200, { "Content-Type": CONTENT_TYPES[extname(file)] ?? "application/octet-stream" })
    createReadStream(file).pipe(response)
}).listen(PORT, () => console.log(`Serving ${ROOT} at http://localhost:${PORT}${BASE_PATH}/`))
