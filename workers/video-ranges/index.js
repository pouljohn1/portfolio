// Safari and iOS play a video only when the server answers byte-range requests with 206,
// which Workers static assets do not do. wrangler.jsonc sends only /videos/* through here.
export default {
  async fetch(request, env) {
    const range = request.method === "GET" ? /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "") : null
    if (!range || (!range[1] && !range[2])) return env.ASSETS.fetch(request)

    const asset = await env.ASSETS.fetch(new Request(request.url))
    if (asset.status !== 200) return asset

    const file = await asset.arrayBuffer()
    const size = file.byteLength
    // "bytes=-500" asks for the last 500 bytes; "bytes=500-" for everything from byte 500.
    const start = range[1] ? Number(range[1]) : Math.max(size - Number(range[2]), 0)
    const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1
    const headers = new Headers(asset.headers)
    headers.set("accept-ranges", "bytes")

    if (start >= size || start > end) {
      headers.set("content-range", `bytes */${size}`)
      headers.delete("content-length")
      return new Response(null, { status: 416, headers })
    }

    headers.set("content-range", `bytes ${start}-${end}/${size}`)
    headers.set("content-length", String(end - start + 1))
    return new Response(file.slice(start, end + 1), { status: 206, headers })
  },
}
