import { storeLink } from "../store-link/index.js"
import { videoRanges } from "../video-ranges/index.js"

// Everything else is a static file, served without this Worker (`run_worker_first` in wrangler.jsonc).
export default {
  async fetch(request, env) {
    return storeLink(request) ?? videoRanges(request, env)
  },
}
