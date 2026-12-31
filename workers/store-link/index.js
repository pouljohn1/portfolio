// The link both game apps share: pjanecze.xyz/gra (Polish) and pjanecze.xyz/play (English).
// Phones go straight to their store. Everything else (computers, iPads, which report themselves as Macs, and the
// robots that build link previews) goes to the game page with both store buttons and the preview metadata.
const pages = { "/gra": "/pl/familijna-gra/", "/play": "/en/familijna-gra/" }

const appStore = "https://apps.apple.com/app/id6805541234"
const googlePlay = "https://play.google.com/store/apps/details?id=pl.paweljaneczek.familijnagra&referrer=utm_source%3Dshare"

// Some robots introduce themselves as a phone, e.g. "Android ... (compatible; Googlebot/2.1)". Cubot makes phones.
const robot = /(?<!cu)bot\/|facebookexternalhit|crawler|spider/i

export function storeLinkTarget(pathname, userAgent) {
  const page = pages[pathname.replace(/\/$/, "").toLowerCase()]
  if (!page) return null
  if (robot.test(userAgent)) return page
  // Windows Phone also claimed to be both Android and iPhone.
  if (/Windows/.test(userAgent)) return page
  if (/iPhone|iPod/.test(userAgent)) return appStore
  if (/Android/.test(userAgent)) return googlePlay
  return page
}

export function storeLink(request) {
  const url = new URL(request.url)
  const target = storeLinkTarget(url.pathname, request.headers.get("user-agent") ?? "")
  if (!target) return null
  // Temporary and never cached: the same address answers differently on every device.
  return new Response(null, {
    status: 302,
    headers: { location: new URL(target, url).href, "cache-control": "no-store", vary: "User-Agent" },
  })
}
