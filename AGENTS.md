# Instrukcje dla agentów

Statyczna strona `pjanecze.xyz`: portfolio autora oraz strony wsparcia, polityki prywatności i strony marketingowe jego aplikacji. Inne repozytoria (np. `~/Workspace/familiada`, `~/Workspace/LighterIOS`) linkują tutaj z App Store Connect i z samych aplikacji.

## Struktura

- Vite + React + `react-router`, budowane do `dist/`.
- Cała treść (en i pl) jest w `src/content.ts`. Routing stron w `src/App.tsx` (`currentPage`), osobne widoki np. `src/FamilyGamePage.tsx`.
- Film na stronie aplikacji dodawaj jako sam odtwarzacz, bez ramki, nagłówków i opisu.
- Na stronie Familijnej Gry opisuj prezentowane funkcje jako obecne; nie dodawaj samodzielnie zapowiedzi „wkrótce w wersji X”.
- Obrazy w `public/images/<projekt>/`, pliki statyczne z korzenia domeny w `public/`.
- `scripts/prepare-routes.mjs` kopiuje `index.html` do katalogu każdej trasy i wstrzykuje metadane SEO dla `familijna-gra`. Nowa trasa wymaga wpisu w tym skrypcie i w `currentPage`.

## Adresy używane przez aplikacje

Nie zmieniaj ani nie usuwaj tych tras bez aktualizacji App Store Connect i aplikacji, które do nich linkują. Każda ma wersje `/en/...` i `/pl/...`.

- `/familijna-gra-support/` - wsparcie i polityka prywatności Familijnej Gry 1.0 (`#policy`), podpięte w ASC i w wydanej aplikacji.
- `/familijna-gra-support/1.1/` - ta sama strona z polityką dla wersji 1.1 i 1.1.1 aplikacji.
- `/familijna-gra-support/1.2/` - polityka dla wersji 1.2 (sygnał „Ktoś szuka rywala” przez Convex).
- `/familijna-gra-support/1.3/` - polityka dla wersji 1.3 i 1.4.0 (anonimowe statystyki odpowiedzi w Convex, pytanie dnia).
- `/familijna-gra-support/1.5/` - polityka dla wersji 1.5.0 (awatar rodziny, publiczny identyfikator rodziny w podsumowaniach meczów i rankingu, powiązanie rodziny z wpisem Game Center w rankingu pytania dnia); aplikacja od tej wersji linkuje tutaj.
- `/familijna-gra-support/1.6/` - polityka dla wersji 1.6 (gra na telewizorze: Google Cast i AirPlay), opublikowana 2026-11-24 przed wydaniem aplikacji. Strona `/familijna-gra/` wskazywała ją od wydania 1.6 (2026-11-27) do wydania 1.8 (2026-12-11).

Polityka Familijnej Gry jest wersjonowana, bo wydana aplikacja i jej listing muszą wskazywać politykę zgodną z tym, co robi dana wersja. Najnowsza treść jest w `content.<locale>.family`; starsze wersje to obiekty nadpisań (np. `policy10`), a pusta sekcja jest ukrywana. Wersję i jej trasę wybierają `familyPolicyVersions`, `familyPolicyVersion` i wybór nadpisań w `FamilySupportPage` w `src/App.tsx`. Zmiana polityki dla nowej wersji aplikacji: dodaj nową trasę (także w `prepare-routes.mjs`), a dotychczasową treść zachowaj jako nadpisania pod jej dotychczasowym adresem.
- `/familijna-gra-support/1.8/` - polityka dla wersji 1.8 (ocena pytań łapkami: anonimowe sumy łapek w Convex), opublikowana 2026-12-07 przed wydaniem aplikacji; aplikacja 1.8 linkuje tutaj. Strona `/familijna-gra/` wskazywała ją od wydania 1.8 (2026-12-11) do wydania 1.10.0 (2026-12-31).
- `/familijna-gra-support/1.10/` - polityka dla wersji 1.10 na iPhone'a i dla aplikacji na Androida („Co Ludzie Powiedzą?”, pakiet `pl.paweljaneczek.familijnagra`: Play Games, Play Billing, AdMob i Firebase na Androidzie; od 2026-12-21 pojedynki obu aplikacji na serwerze gry w Niemczech: tokeny Game Center i Play Games, profil, ranking i historia w Convex, przeniesienie rankingu z CloudKit; teksty Game Center i CloudKit z 1.8 są dla starszych stron w `familyBefore110En`/`familyBefore110Pl`), dodana 2026-12-20; obie aplikacje mają tu linkować. 2026-12-31 część Androida opisuje pytanie dnia (rankingi Play Games), ocenę pytań, grę na telewizorze przez Cast i baner „Ktoś szuka rywala”, jak w wydanym Androidzie 1.10.0. Od wydania 1.10.0 na iOS (2026-12-31) wskazuje ją strona `/familijna-gra/` (`policyPath` w `src/FamilyGamePage.tsx`).
- `/familijna-gra/` - marketing URL Familijnej Gry, wspólny dla iPhone'a i Androida (od 2026-12-31 przyciski App Store i Google Play; polska strona podaje w tytule androidową nazwę „Co Ludzie Powiedzą?”). AdMob szuka `app-ads.txt` w tej domenie.
- `/gra` i `/play` - link, który udostępniają obie aplikacje (polska i angielska wersja; bez prefiksu języka). `workers/store-link/index.js` przekierowuje iPhone'a do App Store, Androida do Google Play, a komputery, iPady i roboty budujące podgląd linku na `/pl/familijna-gra/` lub `/en/familijna-gra/`. Testy: `pnpm test`. Nie usuwaj: adres jest wpisany w wydane aplikacje i w wysłane wiadomości.
- `/lighter/` - strona marketingowa Lightera (zrzuty z App Store w `public/images/lighter/`, metadane SEO w `scripts/prepare-routes.mjs`). Od wydania 3.6.0 (2026-12-31) linkuje do `/lighter-support/3.6/` (`supportPath` w `src/LighterPage.tsx`).
- `/lighter-support/` - wsparcie i polityka Lightera. Lighter w ASC nadal wskazuje stare hosty (`portfolio.pjanecze.chatgpt.site/lighter-support/#policy` i `v0-paul-lab.vercel.app/lighter-support`); nie wyłączaj ich, dopóki wydana wersja Lightera nie przejdzie na `pjanecze.xyz`.
- `/lighter-support/3.6/` - wsparcie i polityka Lightera od wersji 3.6 (zakup jednorazowy, statystyki i raporty o awariach tylko po zgodzie). Aplikacja 3.6 i jej wpis w App Store linkują tutaj. Treść jest w `lighter.v36` w `src/content.ts`; `/lighter-support/` opisuje 3.5.4 i zostaje bez zmian.
- `/beer-simulator-support/` - wsparcie i polityka prywatności (`#policy`) aplikacji Beer Simulator / Symulator Piwa. Aplikacja i jej wpis w App Store linkują do wersji `/en/...` i `/pl/...`.
- `/domalert/` - strona DomAlert.
- `/cachelift/` - strona CacheLift, także pod `/en/cachelift/` i `/pl/cachelift/`. Treść w `src/content.ts`, widok `src/CacheLiftPage.tsx`, ikona i zrzuty okna w `public/images/cachelift/`. Publiczne instalatory są w `pouljohn1/cachelift-releases` na GitHub Releases. Przycisk korzysta ze stałego adresu najnowszego pliku `CacheLift.dmg`, ustawionego w jednym miejscu: `cacheLiftRelease.downloadUrl` w widoku. Ustawienie `null` przywraca stan „już wkrótce”. Nie obiecuj cofania wszystkich operacji: większość plików jest usuwana trwale, a same aplikacje trafiają do Kosza.
- `/cachelift/privacy/` - polityka prywatności CacheLift (DMG) i CacheLift Lite (Mac App Store). Aplikacja i App Store Connect linkują do `/en/cachelift/privacy/`. Polska wersja jest pod `/pl/cachelift/privacy/`.
- `/app-ads.txt` - wspólny dla wszystkich aplikacji z reklamami. Dopisuj wpisy, nie nadpisuj istniejących.

Zmiana zbieranych danych w aplikacji (SDK, analityka, reklamy, zakupy) wymaga aktualizacji polityki prywatności tutaj, daty „Last updated” w obu językach oraz App Privacy w ASC danej aplikacji.

## Build i publikacja

- Hosting: Cloudflare Workers static assets, worker `pjanecze-xyz` (`wrangler.jsonc`), konto Cloudflare `fecfc3afb2a5410b98496ac81d8b56b0`. Strefa DNS `pjanecze.xyz` jest w tym samym koncie.
- `pnpm build` buduje `dist/`. `pnpm run deploy` buduje i publikuje przez `wrangler deploy`. Push na GitHub niczego nie publikuje.
- Podgląd przed publikacją: `pnpm preview` lokalnie albo `https://pjanecze-xyz.pjanecze.workers.dev`.
- `www.pjanecze.xyz` obsługuje osobny Worker `pjanecze-xyz-www-redirect` (`workers/www-redirect/`), który przekierowuje 301 na domenę główną z zachowaniem ścieżki. Publikacja: `pnpm exec wrangler deploy -c workers/www-redirect/wrangler.jsonc`.
- Filmy są w `public/videos/<projekt>/`, najwyżej 25 MiB na plik (limit static assets). Safari i iOS odtwarzają je tylko z odpowiedziami 206, których static assets nie dają, więc `/videos/*` obsługuje `workers/video-ranges/index.js` (wejściem Workera jest `workers/site/index.js`, a jego ścieżki wymienia `run_worker_first` w `wrangler.jsonc`). Po publikacji sprawdź: `curl -s -o /dev/null -w '%{http_code}' -r 0-1 <adres filmu>` ma dać `206`.
- `public/_headers` ustawia roczny cache `immutable` dla `/assets/*` (pliki z hashem). HTML i pozostałe pliki są rewalidowane przy każdym żądaniu, więc nowa wersja jest widoczna od razu.
- Publikacja jest operacją zewnętrzną: wykonuj ją tylko na prośbę użytkownika.

## Weryfikacja po publikacji

- Strona to SPA, więc `curl` trasy zwraca tylko szkielet HTML. Treść sprawdzaj w opublikowanym bundle'u: nazwa pliku z `<script src="/assets/index-*.js">`, potem `grep` charakterystycznych zdań.
- Sprawdź kody odpowiedzi tras z listy powyżej oraz treść `https://pjanecze.xyz/app-ads.txt`.
