import assert from "node:assert/strict"
import { test } from "node:test"

import { storeLink, storeLinkTarget } from "./index.js"

const iPhone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1"
const messengerOnIPhone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/MessengerForiOS;FBAV/500.0]"
const android = "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36"
const cubot = "Mozilla/5.0 (Linux; Android 10; CUBOT/X30) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36"
const mac = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Safari/605.1.15"
const iMessagePreview = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_11_1) AppleWebKit/601.2.4 (KHTML, like Gecko) Version/9.0.1 Safari/601.2.4 facebookexternalhit/1.1 Facebot Twitterbot/1.0"
const googlebot = "Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"

test("phones go to their store", () => {
  for (const path of ["/gra", "/play", "/gra/", "/GRA"]) {
    for (const agent of [iPhone, messengerOnIPhone]) {
      assert.equal(storeLinkTarget(path, agent), "https://apps.apple.com/app/id6805541234")
    }
    for (const agent of [android, cubot]) {
      assert.match(storeLinkTarget(path, agent), /^https:\/\/play\.google\.com\/store\/apps\/details\?id=pl\.paweljaneczek\.familijnagra&/)
    }
  }
})

test("computers, previews and unknown clients get the page in the language of the link", () => {
  for (const agent of [mac, iMessagePreview, googlebot, "WhatsApp/2.23.20.0 A", "TelegramBot (like TwitterBot)", ""]) {
    assert.equal(storeLinkTarget("/gra", agent), "/pl/familijna-gra/")
    assert.equal(storeLinkTarget("/play", agent), "/en/familijna-gra/")
  }
})

test("other addresses are left to the site", () => {
  for (const path of ["/", "/pl/familijna-gra/", "/gra/x", "/player"]) assert.equal(storeLinkTarget(path, iPhone), null)
})

test("the redirect is absolute and never cached", () => {
  const response = storeLink(new Request("https://pjanecze.xyz/gra", { headers: { "user-agent": mac } }))
  assert.equal(response.status, 302)
  assert.equal(response.headers.get("location"), "https://pjanecze.xyz/pl/familijna-gra/")
  assert.equal(response.headers.get("cache-control"), "no-store")
})
