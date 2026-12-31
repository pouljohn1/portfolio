export type Locale = "en" | "pl"

// Family Showdown game data and purchase texts from policy 1.3, shared by the older policy pages (en).
const familyGameData13En = {
  gameDataOne:
    "Your family name is stored locally on your device. If you use iCloud, the app saves your profile in CloudKit and reserves the name in a public database so another family cannot choose it. The name may be visible to other players. Apple's Game Center is used to sign in a player, find an opponent, and exchange data during a match.",
  gameDataTwo:
    "Completed match results are kept in a local queue when syncing is unavailable. Match details are saved to the player's private CloudKit database. In online matches, the host also saves a public summary with family names, date, and score. This summary does not include entered answers or Game Center or iCloud account identifiers. Entered answers are shared with the opponent during a match but are not saved in CloudKit match history.",
  gameDataThree:
    "The online ranking stores the family name, ranking points, number of counted matches, and identifiers of counted matches in a public CloudKit database. The record is linked to a one-way hash of the Game Center identifier. The family name and points are visible to other players on the leaderboard. Solo campaign progress, hints, and Full Game ownership are stored locally on the device. Achievements are reported to Game Center and assigned to your Game Center account.",
  purchases:
    "The Full Game purchase is handled by Apple through the App Store. We do not receive card details or a billing address. The app checks with the App Store whether the purchase is active and stores that information on the device.",
}

// Texts from policy 1.1 to 1.8, before the Android app and the duel server (policy 1.10): iPhone-only subtitle and owner, Game Center and CloudKit duels, and ads described only for hints.
const familyBefore110En = {
  deleteTitle: "",
  gameDataOne:
    "Your family name and family avatar are stored locally on your device. The avatar is an illustration, an emoji or initials on a colored background, chosen from a fixed list in the app; the app does not use photos. If you use iCloud, the app saves your profile in CloudKit and reserves the name in a public database so another family cannot choose it. The reservation stores the name, the avatar and a family ID: a one-way hash of your iCloud account identifier in this app, which stays the same when you change the name. The name and avatar may be visible to other players. Apple's Game Center is used to sign in a player, find an opponent, and exchange data during a match; during a match, the opponent's app also receives your family name, avatar and family ID.",
  gameDataTwo:
    "Completed match results are kept in a local queue when syncing is unavailable. Match details are saved to the player's private CloudKit database. In online matches, the host also saves a public summary with both families' names and family IDs, the language pool, date, and score. Family IDs let the leaderboard show each family's recent duels, also after a name change, so other players can see which families yours has played. Apart from the family IDs, the summary does not include Game Center or iCloud account identifiers or entered answers. Entered answers are shared with the opponent during a match but are not saved in CloudKit match history.",
  gameDataThree:
    "The online ranking stores the family name, avatar and family ID, ranking points, number of counted matches, and identifiers of counted matches in a public CloudKit database. The record is linked to a one-way hash of the Game Center identifier. The family name, avatar and points are visible to other players on the leaderboard. Solo campaign progress, hints, unlocked avatars and Full Game ownership are stored locally on the device. Achievements are reported to Game Center and assigned to your Game Center account.",
  live:
    "When you search for an online opponent, the app tells our signalling service, run by Convex, Inc. in the United States, that someone is searching in your language pool, so players who have the app open can see an anonymous “Someone's waiting” banner and join you through Game Center. To prevent misuse, the app sends Apple's Game Center identity proof. The service checks it with Apple's certificates and keeps only a one-way hash of your Game Center identifier, the language pool and the time. Other players never see who is searching. An entry is deleted when you stop searching, start a match or leave the app, and about 25 seconds after the app stops responding. Counters that limit how often an account can search or join are deleted within two hours. Seeing the banner sends no identifier; as with any online service, Convex processes the connection's IP address to deliver it. You can turn the banner off in Settings. Transfers to the United States are covered by the EU Standard Contractual Clauses in Convex's data processing terms.",
  stats:
    "To improve questions and the list of accepted answers, the app sends anonymous, aggregated answer statistics to our service run by Convex, Inc. in the United States: for each question, the number of attempts and answers, which answer cards were found, and the text of wrong answers in normalized form (lowercase, without diacritics or punctuation). Only guesses made on your device are counted: in Solo, in the Daily Question and in Duels against the bot; in online Duels, the host's device reports the guesses of both players. The statistics contain no player, Game Center, iCloud, device or match identifier, and the service keeps only totals per question and per wrong answer, with the time each answer was last seen. After a Duel round and on the Daily Question result you can also rate the question with a thumb up or down. The rating is remembered on your device, so you can change or withdraw it, and only the change is sent: the service keeps just the total of thumbs up and down for each question, with no player, Game Center, iCloud, device or match identifier. Answers longer than 60 characters or containing five or more digits in a row are never sent. As with any online service, Convex processes the connection's IP address to deliver it. Transfers to the United States are covered by the EU Standard Contractual Clauses in Convex's data processing terms.",
  storageBeforeEmail:
    "We keep profile and result data to run the game and show match history. You can remove local data by uninstalling the app; data stored in CloudKit may remain after uninstalling. To ask about your data, correct it, or request its deletion, email ",
  subtitle: "Support and privacy policy for the iPhone app, published in Poland as Familijna Gra.",
  ownerBeforeEmail:
    "Family Showdown (Familijna Gra in Poland) is operated by Paweł Janeczek. For privacy questions, contact me at ",
  appliesTo: "Applies to app version",
  android: "",
  ads:
    "In Solo, one hint per day is free; you can choose to watch a rewarded ad for another hint. Full Game owners use hints without ads. Google AdMob starts when you request an ad-funded hint; Google’s consent service also runs at launch and when you open privacy choices. Google may process your IP address (to estimate general location), app- or developer-scoped device identifiers, information about ads shown and interactions with them, and diagnostic and performance data to show ads, measure them, and prevent fraud. The app does not request App Tracking Transparency permission and does not obtain an authorized advertising identifier (IDFA). Where required, Google’s form gathers a privacy choice before an ad request. The app requests an ad only when Google’s SDK permits it. A refusal may still allow limited ads, and does not itself earn a hint. A hint is granted only when the ad reports the reward was earned. No ad, early dismissal, or no reward means no extra hint. Where available, you can change your choice in Settings → Privacy choices. In US states covered by Google’s US state regulations message, Privacy choices opens the form where you can opt out of the sale or sharing of your personal information for advertising. We ask Google to limit ads to a parental-guidance content rating and apply category blocks; these filters cannot guarantee that every ad suits every audience. We do not share entered answers, family names, or player identifiers with Google AdMob.",
}

// Texts from policy 1.1 to 1.8, before the Android app (policy 1.10) (pl).
const familyBefore110Pl = {
  deleteTitle: "",
  gameDataOne:
    "Nazwa i awatar rodziny są zapisywane lokalnie na urządzeniu. Awatar to ilustracja, emoji albo inicjały na kolorowym tle, wybierane z zamkniętej listy w aplikacji; aplikacja nie korzysta ze zdjęć. Jeśli korzystasz z iCloud, aplikacja zapisuje profil w CloudKit i rezerwuje nazwę w publicznej bazie, aby nie mogła jej wybrać inna rodzina. Rezerwacja zawiera nazwę, awatar i identyfikator rodziny: jednokierunkowy skrót identyfikatora Twojego konta iCloud w tej aplikacji, który nie zmienia się przy zmianie nazwy. Nazwa i awatar mogą być widoczne innym graczom. Game Center firmy Apple służy do logowania gracza, wyszukiwania przeciwnika i przesyłania danych trwającego meczu; podczas meczu aplikacja rywala otrzymuje też nazwę, awatar i identyfikator Twojej rodziny.",
  gameDataTwo:
    "Wyniki zakończonych meczów zapisujemy w lokalnej kolejce, gdy synchronizacja jest niedostępna. Szczegół meczu trafia do prywatnej bazy CloudKit danego gracza. W meczu online host zapisuje także publiczne podsumowanie zawierające nazwy i identyfikatory obu rodzin, pulę językową, datę i wynik. Dzięki identyfikatorom ranking pokazuje ostatnie pojedynki każdej rodziny, także po zmianie nazwy, więc inni gracze mogą zobaczyć, z kim grała Twoja rodzina. Poza identyfikatorami rodzin podsumowanie nie zawiera identyfikatorów kont Game Center ani iCloud, ani wpisywanych odpowiedzi. Wpisywane odpowiedzi są przekazywane rywalowi podczas meczu, lecz nie zapisujemy ich w historii CloudKit.",
  gameDataThree:
    "Ranking online zapisuje w publicznej bazie CloudKit nazwę, awatar i identyfikator rodziny, punkty rankingowe, liczbę zaliczonych meczów i identyfikatory naliczonych meczów. Rekord jest powiązany z jednokierunkowym skrótem identyfikatora Game Center. Nazwa, awatar i punkty rodziny są widoczne dla innych graczy na tablicy rankingu. Postęp kampanii Solo, podpowiedzi, odblokowane awatary i informacja o zakupie Pełnej gry są zapisywane lokalnie na urządzeniu. Osiągnięcia są przesyłane do Game Center i przypisane do Twojego konta Game Center.",
  live:
    "Gdy szukasz przeciwnika online, aplikacja informuje naszą usługę sygnalizacji, prowadzoną przez Convex, Inc. w Stanach Zjednoczonych, że ktoś szuka gry w Twojej puli językowej. Dzięki temu gracze z otwartą aplikacją widzą anonimowy baner „Ktoś szuka rywala” i mogą dołączyć do Ciebie przez Game Center. Aby zapobiec nadużyciom, aplikacja wysyła potwierdzenie tożsamości Game Center od Apple. Usługa sprawdza je certyfikatami Apple i zapisuje tylko jednokierunkowy skrót identyfikatora Game Center, pulę językową i czas. Inni gracze nie widzą, kto szuka. Wpis jest usuwany, gdy przestajesz szukać, zaczynasz mecz lub wychodzisz z aplikacji, oraz po około 25 sekundach, gdy aplikacja przestanie odpowiadać. Liczniki ograniczające, jak często konto może szukać lub dołączać, są usuwane w ciągu dwóch godzin. Wyświetlanie banera nie wysyła żadnego identyfikatora; jak każda usługa online, Convex przetwarza adres IP połączenia, aby je obsłużyć. Baner możesz wyłączyć w ustawieniach. Przekazywanie danych do Stanów Zjednoczonych zabezpieczają standardowe klauzule umowne UE w warunkach przetwarzania danych Convex.",
  stats:
    "Aby poprawiać pytania i listę akceptowanych odpowiedzi, aplikacja wysyła anonimowe, zagregowane statystyki odpowiedzi do naszej usługi prowadzonej przez Convex, Inc. w Stanach Zjednoczonych: dla każdego pytania liczbę podejść i odpowiedzi, odkryte karty oraz treść błędnych odpowiedzi w znormalizowanej postaci (małe litery, bez polskich znaków i interpunkcji). Liczymy tylko strzały z Twojego urządzenia: w Solo, w pytaniu dnia i w pojedynkach z botem; w pojedynkach online urządzenie gospodarza przekazuje strzały obu graczy. Statystyki nie zawierają identyfikatora gracza, Game Center, iCloud, urządzenia ani meczu, a usługa przechowuje tylko sumy dla pytania i dla każdej błędnej odpowiedzi wraz z czasem jej ostatniego wystąpienia. Po rundzie pojedynku i na wyniku pytania dnia możesz też ocenić pytanie łapką w górę lub w dół. Ocena jest zapamiętywana na Twoim urządzeniu, więc możesz ją zmienić lub cofnąć, a wysyłana jest tylko jej zmiana: usługa przechowuje wyłącznie łączną liczbę łapek w górę i w dół dla każdego pytania, bez identyfikatora gracza, Game Center, iCloud, urządzenia ani meczu. Odpowiedzi dłuższe niż 60 znaków lub zawierające ciąg co najmniej pięciu cyfr nigdy nie są wysyłane. Jak każda usługa online, Convex przetwarza adres IP połączenia, aby je obsłużyć. Przekazywanie danych do Stanów Zjednoczonych zabezpieczają standardowe klauzule umowne UE w warunkach przetwarzania danych Convex.",
  storageBeforeEmail:
    "Dane profilu i wyników przechowujemy na potrzeby działania gry i historii meczów. Dane lokalne możesz usunąć, odinstalowując aplikację; dane zapisane w CloudKit mogą pozostać po odinstalowaniu. Jeśli chcesz uzyskać informacje o swoich danych, poprawić je lub poprosić o ich usunięcie, napisz na ",
  subtitle: "Wsparcie i polityka prywatności aplikacji na iPhone'a.",
  ownerBeforeEmail:
    "Za aplikację Familijna Gra odpowiada Paweł Janeczek. W sprawach prywatności skontaktujesz się ze mną pod adresem ",
  appliesTo: "Dotyczy wersji aplikacji",
  android: "",
  ads:
    "W Solo jedna podpowiedź dziennie jest darmowa; kolejną możesz otrzymać po dobrowolnym obejrzeniu reklamy nagradzanej. Po zakupie Pełnej gry podpowiedzi działają bez reklam. Google AdMob uruchamia się po wybraniu podpowiedzi za reklamę; usługa zgód Google działa też przy uruchomieniu aplikacji i otwarciu ustawień prywatności. Google może przetwarzać adres IP (do określenia przybliżonej lokalizacji), identyfikatory urządzenia przypisane do aplikacji lub dewelopera, informacje o wyświetlonych reklamach i interakcjach z nimi oraz dane diagnostyczne i wydajnościowe, aby wyświetlać reklamy, mierzyć ich skuteczność i zapobiegać nadużyciom. Aplikacja nie prosi o zgodę App Tracking Transparency i nie uzyskuje autoryzowanego identyfikatora reklamowego (IDFA). Gdy jest to wymagane, formularz Google zbiera wybór przed żądaniem reklamy. Aplikacja żąda reklamy tylko wtedy, gdy SDK Google na to pozwala. Odmowa może nadal pozwalać na ograniczone reklamy i sama nie przyznaje podpowiedzi. Podpowiedź przyznajemy wyłącznie po potwierdzeniu nagrody przez reklamę. Brak reklamy, wcześniejsze zamknięcie lub brak nagrody oznacza brak dodatkowej podpowiedzi. Tam, gdzie opcja jest dostępna, wybór zmienisz przez Ustawienia → Ustawienia prywatności. W stanach USA objętych komunikatem Google dotyczącym przepisów stanowych pozycja Ustawienia prywatności otwiera formularz, w którym możesz zrezygnować ze sprzedaży lub udostępniania swoich danych osobowych na potrzeby reklam. Prosimy Google o limit treści reklam do poziomu wymagającego wskazówek rodzicielskich i stosujemy blokady kategorii; filtry nie gwarantują dopasowania każdej reklamy do każdego odbiorcy. Nie przekazujemy Google AdMob wpisywanych odpowiedzi, nazw rodzin ani identyfikatorów graczy.",
}

// Answer statistics text from policy 1.3 to 1.6, before question ratings (app 1.8).
const familyStats16En = {
  statsTitle: "Answer statistics",
  stats:
    "To improve questions and the list of accepted answers, the app sends anonymous, aggregated answer statistics to our service run by Convex, Inc. in the United States: for each question, the number of attempts and answers, which answer cards were found, and the text of wrong answers in normalized form (lowercase, without diacritics or punctuation). Only guesses made on your device are counted: in Solo, in the Daily Question and in Duels against the bot; in online Duels, the host's device reports the guesses of both players. The statistics contain no player, Game Center, iCloud, device or match identifier, and the service keeps only totals per question and per wrong answer, with the time each answer was last seen. Answers longer than 60 characters or containing five or more digits in a row are never sent. As with any online service, Convex processes the connection's IP address to deliver it. Transfers to the United States are covered by the EU Standard Contractual Clauses in Convex's data processing terms.",
}

// Answer statistics text from policy 1.3 to 1.6, before question ratings (app 1.8) (pl).
const familyStats16Pl = {
  statsTitle: "Statystyki odpowiedzi",
  stats:
    "Aby poprawiać pytania i listę akceptowanych odpowiedzi, aplikacja wysyła anonimowe, zagregowane statystyki odpowiedzi do naszej usługi prowadzonej przez Convex, Inc. w Stanach Zjednoczonych: dla każdego pytania liczbę podejść i odpowiedzi, odkryte karty oraz treść błędnych odpowiedzi w znormalizowanej postaci (małe litery, bez polskich znaków i interpunkcji). Liczymy tylko strzały z Twojego urządzenia: w Solo, w pytaniu dnia i w pojedynkach z botem; w pojedynkach online urządzenie gospodarza przekazuje strzały obu graczy. Statystyki nie zawierają identyfikatora gracza, Game Center, iCloud, urządzenia ani meczu, a usługa przechowuje tylko sumy dla pytania i dla każdej błędnej odpowiedzi wraz z czasem jej ostatniego wystąpienia. Odpowiedzi dłuższe niż 60 znaków lub zawierające ciąg co najmniej pięciu cyfr nigdy nie są wysyłane. Jak każda usługa online, Convex przetwarza adres IP połączenia, aby je obsłużyć. Przekazywanie danych do Stanów Zjednoczonych zabezpieczają standardowe klauzule umowne UE w warunkach przetwarzania danych Convex.",
}

// Family Showdown game data and purchase texts from policy 1.3, shared by the older policy pages (pl).
const familyGameData13Pl = {
  gameDataOne:
    "Podana nazwa rodziny jest zapisywana lokalnie na urządzeniu. Jeśli korzystasz z iCloud, aplikacja zapisuje profil w CloudKit i rezerwuje nazwę w publicznej bazie, aby nie mogła jej wybrać inna rodzina. Nazwa może być widoczna innym graczom. Game Center firmy Apple służy do logowania gracza, wyszukiwania przeciwnika i przesyłania danych trwającego meczu.",
  gameDataTwo:
    "Wyniki zakończonych meczów zapisujemy w lokalnej kolejce, gdy synchronizacja jest niedostępna. Szczegół meczu trafia do prywatnej bazy CloudKit danego gracza. W meczu online host zapisuje także publiczne podsumowanie zawierające nazwy rodzin, datę i wynik. Nie zawiera ono wpisywanych odpowiedzi ani identyfikatorów kont Game Center lub iCloud. Wpisywane odpowiedzi są przekazywane rywalowi podczas meczu, lecz nie zapisujemy ich w historii CloudKit.",
  gameDataThree:
    "Ranking online zapisuje w publicznej bazie CloudKit nazwę rodziny, punkty rankingowe, liczbę zaliczonych meczów i identyfikatory naliczonych meczów. Rekord jest powiązany z jednokierunkowym skrótem identyfikatora Game Center. Nazwa rodziny i punkty są widoczne dla innych graczy na tablicy rankingu. Postęp kampanii Solo, podpowiedzi i informacja o zakupie Pełnej gry są zapisywane lokalnie na urządzeniu. Osiągnięcia są przesyłane do Game Center i przypisane do Twojego konta Game Center.",
  purchases:
    "Zakup Pełnej gry obsługuje Apple w App Store. Nie otrzymujemy danych karty ani adresu rozliczeniowego. Aplikacja sprawdza w App Store, czy zakup jest aktywny, i zapisuje tę informację na urządzeniu.",
}

export const content = {
  en: {
    meta: {
      home: "Portfolio of Paweł Janeczek — frontend developer and maker of web and iPhone apps.",
      domalert: "DomAlert — property deals, price comparisons, saved searches and alerts.",
      lighter: "Lighter support and privacy policy.",
      lighterApp: "Lighter Simulator - 3D lighters, Twin Jet torches and a Studio for your own designs on iPhone and iPad.",
      beer: "Beer Simulator support and privacy policy.",
      cachelift: "CacheLift - a free macOS app to find app caches, old downloads and unused files, review their risks and choose what to clean.",
      cacheliftPrivacy: "Privacy policy for CacheLift and CacheLift Lite, including disk access and optional usage and crash reports.",
      family: "Family Showdown support and privacy policy. Published in Poland as Familijna Gra.",
      familyGame: "Family Showdown - a family guessing game for iPhone and Android with a Daily Question, Solo challenges, online duels, offline bot matches and play on your TV.",
    },
    controls: {
      language: "Language",
      appearance: "Appearance",
      light: "Light",
      dark: "Dark",
      back: "Back to portfolio",
    },
    home: {
      greeting: "Hey, I'm Pawel",
      introduction:
        "I build web and mobile apps, from DomAlert to Family Showdown for iPhone and Android, and Lighter for iPhone. I work on frontend at Inter Cars and bring over a decade of experience across iOS, Android, web and backend development.",
      projects: "Projects",
      work: "Experience",
      connect: "Connect",
      domalert: "Finding and getting notified about best deals on the apartments market.",
      poliswar: "A vibe coded strategic multiplayer game for fun.",
      lighter: "3D lighters, Twin Jet torches and your own designs in Studio. For iPhone and iPad.",
      familyTitle: "Family Showdown",
      family: "A family guessing game for iPhone and Android. Guess popular answers, play Solo or duel online or against a bot.",
      cachelift: "A free Mac app to find what takes up space and choose what to clean.",
      experience: [
        {
          organization: "Inter Cars S.A.", role: "Software Engineer", period: "Feb 2026 – present",
          description: "Frontend development for Inter Cars.", href: "https://intercars.eu",
        },
        {
          organization: "Homebrew Hackers Club", role: "CTO", period: "Aug 2025 – Jan 2026",
          description: "Technology leadership for Hacklab, a learning platform.", href: "https://hacklab.so",
        },
        {
          organization: "Qbit.", role: "Full Stack Developer", period: "Oct 2018 – Jun 2024",
          description: "Sole developer across iOS, Android, React web interfaces and Django backend services.", href: null,
        },
        {
          organization: "Polidea", role: "Staff Software Engineer", period: "Sep 2017 – Oct 2018",
          description: "Led an Android team and frontend projects, including hiring and mentoring developers.", href: null,
        },
        {
          organization: "Polidea", role: "Senior Software Engineer", period: "Sep 2014 – Sep 2015",
          description: "Led iOS and Android projects and mentored developers on architecture and code quality.", href: null,
        },
        {
          organization: "Polidea", role: "Software Engineer", period: "Jun 2012 – Sep 2014",
          description: "Built iOS apps in Objective-C and integrated backend services through REST APIs.", href: null,
        },
        {
          organization: "Asseco Business Solutions SA", role: "iOS/Android Programmer", period: "Dec 2011 – Jun 2012",
          description: "Developed in-house iOS and Android applications with Objective-C and Java.", href: null,
        },
      ],
    },
    cachelift: {
      title: "CacheLift",
      eyebrow: "Free app for macOS",
      headline: "Reclaim space on your Mac",
      introduction: "App caches, forgotten downloads and leftovers accumulate over time. CacheLift brings them into one place, explains what they are and lets you choose what goes.",
      download: "Download for macOS",
      downloadSoon: "Download coming soon",
      downloadStatus: "The first public download is being prepared.",
      requirements: "Requires macOS 14 or later.",
      highlights: ["Free", "No account needed", "Review before cleaning"],
      iconAlt: "CacheLift icon with white layers lifting from a turquoise background",
      howTitle: "A clearer picture. More room.",
      steps: [
        { title: "Find the buildup", description: "Scan your Mac to see which files take up space, grouped by category and size." },
        { title: "See what matters", description: "Read what each item is, why it was found and what removing it could affect." },
        { title: "Choose what goes", description: "Select individual items and review the actions before you confirm. Use a dry run to preview the cleanup." },
      ],
      galleryTitle: "The app",
      galleryDescription: "A scan groups files by what they are, marks the risk, and shows the command that runs after you confirm.",
      screenshots: [
        {
          image: "scan",
          title: "The command behind a cleanup",
          description: "The inspector names the item, the risk, and the command CacheLift runs after you confirm.",
          alt: "CacheLift with iOS Simulators selected. The inspector for Runtime iOS 26.5 shows a caution note and the command xcrun simctl runtime delete.",
        },
        {
          image: "dark",
          title: "Space used by the simulators",
          description: "Runtimes and devices are listed with their size, each marked Caution. The selected runtime says removing it means downloading it again from Xcode.",
          alt: "CacheLift listing iOS simulator runtimes and devices with sizes, each marked Caution. Runtime iOS 26.5 is selected.",
        },
        {
          image: "review",
          title: "Nothing goes until you confirm",
          description: "The review lists the selection, the space it would free, and a dry run that deletes nothing.",
          alt: "CacheLift review sheet for 22.1 GB from four caution items, with a dry run option and Cancel and Clean buttons",
        },
      ],
      featuresTitle: "The everyday clutter, and the less obvious leftovers",
      features: [
        { title: "App and browser caches", description: "Find accumulated browser and app caches, temporary files and old logs." },
        { title: "Downloads and old installers", description: "Review old downloads and installers that may have outlived their usefulness." },
        { title: "Unused apps and their leftovers", description: "Spot apps you may no longer use and data left behind by uninstalled apps. These are suggestions for you to check." },
        { title: "Room for your projects, too", description: "Inspect Xcode build data, git worktrees, package caches, AI tool data, Docker and databases when you use developer tools." },
        { title: "Menu bar and a schedule", description: "CacheLift can stay in the menu bar and show free space. While it is open, safe items can be removed daily or weekly. You are notified only when something was removed." },
      ],
      controlTitle: "You make the call",
      controlDescription: "A large file is not automatically a disposable file. CacheLift gives each cleanable item a risk level so you can judge the trade-off.",
      risks: [
        { title: "Safe", description: "Usually regenerated automatically, or identified as old or orphaned." },
        { title: "Caution", description: "May require a rebuild or download, or is a suggestion that needs your review." },
        { title: "Danger", description: "May contain work, archives, device backups or database data that you could lose." },
      ],
      deletionNote: "Most cleanup actions permanently remove files or data. App bundles are moved to the Trash. Review the selection and keep a backup of anything important.",
      accessTitle: "Choose the access you give",
      accessDescription: "Full Disk Access is optional. Grant it to include protected locations, or skip it and scan what macOS allows. Photos and other personal libraries may appear for information without being offered for deletion.",
      supportTitle: "Questions or feedback?",
      supportDescription: "CacheLift is made by Paweł Janeczek. Get in touch if you have a question or a suggestion.",
      contact: "Email the developer",
      privacy: "Privacy policy",
      footerName: "CacheLift · Paweł Janeczek",
    },
    cacheliftPrivacy: {
      title: "CacheLift Privacy Policy",
      updated: "Last updated December 1, 2026",
      editions: "This policy covers CacheLift, the Developer ID-signed DMG from this website, and CacheLift Lite, the free, sandboxed edition from the Mac App Store.",
      sections: [
        {
          title: "What stays on your Mac",
          paragraphs: [
            "Both editions scan and clean files on your Mac. CacheLift Lite asks you to select your startup disk (usually Macintosh HD) in a macOS open panel. It stores that permission on your Mac for future scans.",
            "Neither edition has accounts or ads, and neither tracks you across apps or websites. CacheLift excludes file paths, file, folder and project names, names of apps found on disk, volume names, hostnames, account names, search text, and scanner or cleaner messages from its report fields. A system-generated crash stack trace can contain a path if macOS was handling one when the app crashed.",
          ],
        },
        {
          title: "Your choice to share reports",
          paragraphs: [
            "Anonymous usage and crash reports are off by default. Nothing is sent to Firebase until you choose Share Reports at first launch or turn on \"Share anonymous usage and crash reports\" in Settings. Choose Don't Share to keep reports off. You can stop sharing at any time using the same switch.",
            "Only the Developer ID-signed CacheLift release and the Mac App Store-signed copy of CacheLift Lite can send reports. Debug and local builds never send them. Crashes that happen before you agree to share reports are never uploaded.",
          ],
        },
        {
          title: "What reports contain",
          paragraphs: [
            "Usage reports contain app and macOS versions, processor architecture, launch and update events, feature and settings choices, and scan and cleanup results. Results include timings, counts, size ranges, Full Disk Access status, and fixed scanner, risk and error labels. Lite can also report when you grant access to the startup disk.",
            "Crash reports include a stack trace and the app version, macOS version and device model. Reports about failed scans and safety checks contain only a fixed error label and, when available, the scanner key.",
          ],
        },
      ],
      googleTitle: "Who receives reports",
      google: "Reports go to Google's Firebase Analytics and Firebase Crashlytics. Firebase also collects standard events such as session starts and screen views, an app instance ID it generates, the OS version, device model and language. Google says it uses the IP address to estimate a general location and then discards it. CacheLift supplies no user ID, hardware ID or advertising ID and keeps ad personalization off.",
      googleLink: "Privacy and security in Firebase",
      contactTitle: "Contact",
      contactBeforeEmail: "For privacy questions, email Paweł Janeczek at ",
    },
    domalert: {
      title: "DomAlert",
      eyebrow: "Property discovery",
      introduction:
        "DomAlert brings property listings into one place and highlights offers priced below similar homes nearby. It helps people spot opportunities, follow price changes and hear about matching listings as they appear.",
      visit: "Visit domalert.pl",
      socialTitle: "Follow DomAlert",
      showcaseTitle: "Inside DomAlert",
      showcase: [
        ["Spot a deal", "An offer is shown alongside its price per square metre and how it compares with similar properties nearby."],
        ["See the full picture", "The property view brings together the listing, its location, price history and comparable offers."],
        ["Compare opportunities", "Nearby listings can be scanned side by side, with the difference from the local average visible at a glance."],
      ],
      exampleLabel: "Example from DomAlert",
      cheaperLabel: "cheaper than nearby offers",
      dealsLabel: "2 deals",
      lowerLabel: "cheaper",
      offerImageAlt: "Illustrated property on a map from DomAlert",
      appImageAlt: "DomAlert property view with listing details, map and price history",
      nearbyImageAlt: "Illustration of a nearby property",
      featuresTitle: "What you can do",
      features: [
        ["Find listings in one place", "Browse new offers collected from popular Polish property portals."],
        ["Explore locations", "Search selected areas for properties that match your criteria."],
        ["Spot lower prices", "Compare an asking price per square metre with similar nearby properties."],
        ["Follow price history", "See how the price of a listing has changed over time."],
        ["Save what matters", "Keep useful filters and listings close at hand."],
        ["Get alerts", "Choose email, SMS or web push updates about new offers and changes, immediately or in a daily summary."],
      ],
    },
    lighter: {
      title: "Lighter Support",
      aboutTitle: "About the App",
      about:
        "Lighter is a premium, realistic virtual simulator for iPhone built with SwiftUI and CoreMotion. Experience the art of fire with authentic physics-based flame movement, a variety of elegant themes, and intuitive gesture controls that make it feel like a real lighter in your hand.",
      featuresTitle: "Key Features",
      features: [
        ["Interactive Flame Physics", "The flame reacts to your device's tilt and movement in real-time."],
        ["Lighter Collection", "Choose from premium themes including Classic Silver, Gold Plated, Magma Style, and Antique Brass."],
        ["Authentic Experience", "High-quality sound effects and realistic flint wheel mechanical animations."],
        ["Flashlight Integration", "The device flashlight synchronizes with the flame state for an immersive effect."],
        ["Intuitive Gestures", "Swipe to open the lid, strike the flint wheel to ignite, and tap or close to extinguish."],
        ["Works Offline", "Enjoy the full experience without any internet connection."],
      ],
      contactTitle: "Contact Support",
      contact: "Having issues with the app or have suggestions for new themes? I'd love to hear from you.",
      email: "Email",
      privacyTitle: "Privacy Policy",
      privacyUpdated: "Last updated: November 4, 2026",
      privacyBeforeLink:
        "Lighter uses Firebase Analytics to understand aggregate feature usage and Firebase Crashlytics to diagnose crashes and recoverable errors. Firebase may process device, app, usage, and diagnostic information as described in ",
      privacyLink: "Google's privacy documentation",
      privacyAfterLink: ".",
      privacyUsage:
        "Usage events distinguish whether a lighter is displayed in 2D or 3D and record actions such as opening or closing the lid and lighting the flame.",
      privacyLimits:
        "Lighter does not send imported images, creator names, theme names, or CloudKit record identifiers to these services. It does not use advertising identifiers or cross-app tracking. Lighter's own events do not include a price or a transaction identifier. Firebase Analytics can still record App Store purchases on its own, including the product and the price, when a subscription is bought or renewed.",
      privacyPurchases:
        "Lighter Premium is an auto-renewable subscription. Apple processes the purchase and the payment, and Lighter never receives your payment details. The app checks your subscription status on your device through StoreKit. Lighter's own analytics record only where a purchase screen was opened and whether the purchase succeeded, was restored, cancelled, pending or failed.",
      requirementsTitle: "Requirements",
      requirements: ["iOS 16.0 or later", "iPhone (Real device required for motion-sensing physics)"],
      // Lighter 3.6: one-time purchase and consent before any statistics. The fields above describe 3.5.4 and stay at /lighter-support/.
      v36: {
        about: "Lighter is a realistic virtual lighter for iPhone and iPad. Flip the lid, strike the wheel and watch the flame follow every tilt. There is no real fire in it.",
        requirements: ["iOS 16.6 or iPadOS 16.6, or later", "iPhone or iPad with motion sensors, so that the flame can follow the tilt"],
        privacyUpdated: "Last updated: December 27, 2026. Applies to Lighter 3.6 and later.",
        privacy: [
          ["Who is responsible", "Paweł Janeczek, the developer of the app. The contact address is above."],
          ["What stays on your device", "Motion sensor readings only move the flame and the background, and are never saved or sent. Your Studio projects, the photos you use in them and your settings are kept on the device, unless you share a project."],
          ["What is collected, if you agree", "At first launch, Lighter asks whether you want to share usage statistics and crash reports. It sends none until you agree, and works the same if you refuse. You can change your choice at any time in Settings. If you agree, the data goes to Google (Firebase Analytics and Crashlytics) with a random identifier of this installation. It covers which screens you open, actions such as opening the lid or lighting the flame, whether the lighter was 2D or 3D, saving, deleting, sharing and liking, adding a photo (never the photo itself), rating requests, where the purchase screen was opened and how the purchase ended. Firebase adds basic information on its own: when and for how long the app was used, the device model, the versions of iOS and of the app, the language, an approximate location derived from the IP address, and App Store purchases with the product and the price. A crash report describes the state of the app and the device at the moment of the crash. Lighter also reports errors that did not close it, such as a failed save, share or purchase, with the type and code of the error."],
          ["What is not collected", "Statistics and crash reports never include your photos, the names of your projects or links. There are no ads, no advertising identifier, and you are not tracked across apps or websites."],
          ["Sharing and likes", "When you share a Studio project, its name, appearance and the photos used in it are saved in Apple iCloud, and anyone with the link can open them. A project made in an older version can also carry a creator name: the one you chose then, or the device name given by iOS. All of this stays there until you choose “Stop sharing” on the project. Do it before you delete the project, because deleting it from the device does not remove what you shared. If the project is no longer in Studio, send me its link and I will remove it. The link includes the name of the project. Likes only change a shared counter for the lighter you like. iCloud connects these records with your iCloud account, but Lighter does not receive the name or email address of that account."],
          ["Purchases", "Lighter Premium is a one-time purchase. Apple processes the payment, and Lighter never receives your payment details. The app checks on your device, through the App Store, whether you own it."],
          ["Who else receives the data", "Google, which processes statistics and crash reports for us as the provider of Firebase, on servers that may be outside your country, Apple, which runs iCloud and the App Store, and Cloudflare, which hosts the web page shown when a shared link is opened in a browser and then receives the link and the IP address. The data is not sold. The basis for statistics and crash reports is your consent."],
          ["How to change your mind", "Switch off “Help improve Lighter” in the settings of the app at any time. Lighter then stops sending statistics and crash reports."],
          ["Access and deletion", "To ask for access, deletion or an explanation, write to the address above. The app does not know who you are, so we may be unable to find data that belongs to you. You may also complain to your data protection authority."],
        ],
        privacyGoogle: "More about how Google handles this data: ",
        privacyGoogleLink: "privacy and security in Firebase",
      },
    },
    beer: {
      title: "Beer Simulator Support",
      about: "Beer Simulator turns an iPhone into a mug: tap to pour, tilt to take a sip. It is a visual joke for adults, with no real drink in it.",
      helpTitle: "Help",
      help: [
        ["The beer does not pour.", "Hold the phone upright and tap the screen. When the mug is full or tilted too far, the tap waits."],
        ["How do I change the flow?", "Slide a finger left to pour slower and right to pour faster. At the left edge the stream stops."],
        ["How do I get less foam?", "Tilt the phone before you pour, so that the beer runs down the side."],
        ["There is no sound.", "Turn the volume up. The app also plays with the phone in silent mode. If it stays quiet, close the app and open it again."],
      ],
      contactTitle: "Contact",
      contact: "Something does not work, or you have an idea? Write to ",
      privacyTitle: "Privacy Policy",
      privacyUpdated: "Last updated: December 27, 2026. Applies to Beer Simulator for iPhone.",
      privacy: [
        ["Who is responsible", "Paweł Janeczek, the developer of the app. The contact address is above."],
        ["What stays on your phone", "Motion sensor readings are used only to move the beer and are never saved or sent. Which tips you have seen, which beer you chose, whether the sound is off and whether the app has asked for a rating are kept on the phone and removed together with the app. The picture of your mug is made on the phone and goes only where you send or save it. We never receive it."],
        ["What is collected, if you agree", "At the first start the app asks whether you want to share usage statistics. Until you agree, it sends none, and it works the same if you refuse. If you agree, it uses Google Firebase Analytics and sends a few events: the first pour, the first drink, pouring another mug, which tips were learnt or skipped, which kind of beer was chosen, that a picture of the mug was sent or saved (not the picture, nor where it went), and that iOS was asked to show the rating request. Firebase adds basic information on its own: that the app was opened and for how long, a random identifier of this installation, the model of the phone, the versions of iOS and of the app, the language, and an approximate location derived from the IP address."],
        ["What is not collected", "No name, email address, account, precise location, advertising identifier or sensor data. There are no ads, and you are not tracked across apps or websites."],
        ["What it is used for", "Only to see whether people find out how to use the app and to improve it. The basis is your consent. The data is not sold."],
        ["Who else receives it", "Google, which processes the data for us as the provider of Firebase, on servers that may be outside your country, and which is bound by its data processing terms to protect it. Nobody else."],
        ["How to change your mind", "You can withdraw your consent at any time. Switch off “Share usage statistics” in the menu of the app (from version 1.1), or in the Settings app under Apps, Beer Simulator. The app then stops sending statistics and deletes the identifier of the installation from the phone; after a change in Settings it does so when you go back to it."],
        ["How long it is kept, and deletion", "Google deletes event data tied to an installation identifier after 14 months at the latest. Totals that identify nobody may be kept longer. To ask for access, deletion or an explanation, write to the address above. The app does not know who you are, so we may be unable to find data that belongs to you. You may also complain to your data protection authority."],
      ],
      privacyGoogle: "More about how Google handles this data: ",
      privacyGoogleLink: "privacy and security in Firebase",
    },
    lighterApp: {
      title: "Lighter Simulator",
      eyebrow: "2D & 3D · iPhone & iPad",
      headline: "Raise a flame.",
      introduction: "Flip the lid, strike the wheel and watch the flame follow every tilt. Explore lighters in 3D, fire up a Twin Jet torch or build a lighter of your own in Studio.",
      download: "Download on the",
      availability: "iPhone & iPad · iOS / iPadOS 16.6 or later · Free with optional Premium",
      highlights: ["3D lighters", "Twin Jet torches", "2D & 3D Studio"],
      heroAlt: "Lighter Simulator App Store screenshot showing an open lava-textured lighter with a glowing flame",
      videoEyebrow: "See it in motion",
      videoTitle: "A little fire. A lot to play with.",
      videoDescription: "Watch the App Store preview, then explore the latest lighters and tools in the app. Play with sound to hear the lid and flint wheel.",
      videoLabel: "Lighter Simulator App Store preview",
      videoFallback: "Download the preview video",
      features: [
        ["Turn it around in 3D", "Explore the case from every side, flip the hinged lid and watch the flame respond to tilt. Try Volcanic Crust, Living Moss, Gold Dragon and more."],
        ["Hold for Twin Jet", "Press and hold the torch button for two roaring jets. Choose a ready-made torch or make your own in Studio."],
        ["Build it in Studio", "Choose 2D or 3D, a flint wheel or Twin Jet. Pick a finish, tint the metal and adjust the flame. Use your photos in 2D designs and share your creations with a link."],
      ],
      premium: "Most lighters, all backgrounds and Studio are free. Lighter Premium is an optional in-app purchase for every Premium skin. Sharing designs requires iCloud.",
      howTitle: "Flip. Spark. Feel.",
      howSubtitle: "Gestures, sound and haptics.",
      steps: [
        ["Flip the lid", "Open and close the lid with a gesture. On supported devices you also get mechanical sounds and haptic feedback."],
        ["Light it up", "Spin the flint wheel to throw sparks and light the flame. On a Twin Jet torch, press and hold the button instead."],
        ["Move with it", "The flame reacts to your device’s tilt and movement in real time. Close the lid to put it out."],
      ],
      galleryTitle: "Make it yours",
      galleryDescription: "The latest App Store screenshots: 3D lighters, Studio, photo designs and a catalog of 34 ready-made lighters.",
      screenshots: [
        { image: "3d", title: "Explore every angle", description: "Turn a 3D lighter around and try its working lid, wheel and flame.", alt: "App Store screenshot presenting a three-dimensional lighter" },
        { image: "studio-3d", title: "Your own 3D lighter", description: "Choose the model and finish, tint the case and insert, then make the flame yours.", alt: "Studio editor showing options for creating a custom 3D lighter" },
        { image: "themes", title: "Find your next favourite", description: "Browse 34 lighters, from polished metals and playful artwork to 3D skins and Twin Jet torches.", alt: "Lighter theme catalog with a grid of ready-made lighter designs" },
        { image: "tilt", title: "Follow the flame", description: "Tilt your device and watch the flame bend and flicker as you move.", alt: "App Store screenshot demonstrating the flame responding to device tilt" },
        { image: "studio", title: "Start with a photo", description: "Use your photos as a 2D case texture or background, then adjust the flame, glow and shadows.", alt: "Studio editor presenting a photo used as a custom lighter texture" },
        { image: "likes", title: "Like it. Share it.", description: "Like your favourite catalog themes and send a theme link to a friend. Share your own Studio designs, too.", alt: "App Store screenshot presenting theme likes and sharing" },
      ],
      note: "The flame is a simulation for entertainment. No real fire.",
      linksTitle: "Support and privacy",
      support: "Get support",
      privacy: "Privacy policy",
    },
    familyGame: {
      title: "Family Showdown",
      eyebrow: "English edition · iPhone and Android",
      headline: "What would you answer?",
      introduction: "What can we put on a pizza? What do we take to the beach? Type the answers you think other people would give, reveal the board and play for the points. Play solo, against another family or all together in front of the TV. Family Showdown is a family guessing game in English.",
      download: "Download on the",
      storeUrl: "https://apps.apple.com/us/app/family-showdown-quiz/id6805541234",
      playDownload: "Get it on",
      playUrl: "https://play.google.com/store/apps/details?id=pl.paweljaneczek.familijnagra&hl=en_US",
      availability: "Free with an in-app purchase · iOS 17 or later · Android 8.0 or later · App Store and Google Play in the US",
      androidName: "",
      footerAndroidName: "",
      highlights: ["Daily Question", "Solo campaign", "Online duels", "Play on TV"],
      heroImage: "en-guess",
      heroAlt: "Family Showdown promotional image with the host and a board asking what we take to the beach",
      video: {
        src: "/videos/familijna-gra/preview-en-1.11.mp4",
        poster: "/images/familijna-gra/preview-en-1.11.webp",
        label: "Family Showdown preview video",
        fallback: "Download the preview video",
      },
      howTitle: "One board. Plenty of ideas.",
      howSubtitle: "Up to five rounds. Every answer counts.",
      steps: [
        ["Guess an answer", "Type the answer you think other people would give. A match is revealed on the board and its points go into the round."],
        ["Watch your misses", "In a duel you have three misses and a timed turn. After three misses, or when the timer runs out, the other side gets one answer to win all the points of the round."],
        ["Win for your family", "Rounds 3 and 4 are worth 1.5 times the points and round 5 double. A match ends early once the lead cannot be caught, and a tied score plays one more round."],
      ],
      galleryTitle: "What is inside",
      galleryDescription: "Duels online or against a bot, play on your TV, a Solo campaign with a Christmas chapter and a Daily Question with its archive.",
      screenshots: [
        { image: "en-solo", title: "Your Solo adventure", description: "Five chapters and 30 challenges on one scrolling map, with a Finale at the end of each chapter.", alt: "App Store image with the host and the Solo map of chapter 1, Around the House, ending at the Finale gate" },
        { image: "en-tv", title: "Play together on your TV", description: "The board goes on the big screen, and your phone becomes the host's remote.", alt: "App Store image with the game board on a TV and the phone used as a remote" },
        { image: "en-play", title: "Online or against a bot", description: "Find an opponent, or choose Play locally to start a bot match.", alt: "App Store image presenting a local match against a bot and an online match" },
        { image: "en-daily-challenge", title: "Challenge your friends", description: "Share your Daily Question result, invite Game Center friends and check today's ranking.", alt: "App Store image with a Daily Question result, the challenge button and today's ranking" },
        { image: "en-takeover", title: "One answer can change it all", description: "After three misses the other side gets one shot at the points of the round.", alt: "App Store image with the one chance to win the points message over a board about the cinema" },
        { image: "en-christmas", title: "Christmas in the game", description: "In the holiday season the start screen, the host, the music and the icon go festive.", alt: "Festive start screen with the host in a Santa hat" },
        { image: "en-archive", title: "Daily Question archive", description: "Browse the calendar of editions and your scores.", alt: "Calendar of the Daily Question archive with scores of past days" },
        { image: "en-finale", title: "The chapter Finale", description: "Six boards, one answer for each and 50 seconds for the whole chapter Finale.", alt: "Introduction of the chapter Finale with the timer and star thresholds" },
        { image: "en-ranking", title: "Climb the leaderboard", description: "Online wins move your family up the ranking, shown with your name and avatar.", alt: "Duel leaderboard with family avatars, names and points" },
      ],
      details: [
        ["Play on your TV", "Put the board on your TV with Google Cast, or AirPlay on iPhone, and host two teams from your phone: the phone is the remote and shows every answer. Take turns starting rounds or start every round with Who's first?, a race to tap the phone. The phone and the TV need the same Wi-Fi network. One match a day is free."],
        ["Duel", "Play another family online, whether they use an iPhone or Android, climb the English leaderboard and earn achievements in Game Center or Play Games. You can also choose Play locally and face a bot, even offline. A match has up to five rounds, with a tiebreaker if needed."],
        ["Daily Question", "One new board every day, shared by players using the same language. You get one try and three lives. Build your streak, compare scores on Game Center or Play Games, see today's leaderboard, share your result and set a reminder. On iPhone with iOS 26 you can challenge Game Center friends. New boards download over the internet."],
        ["Daily Question archive", "A calendar keeps the editions that have started, with your scores. With Full game you can play the past days you missed. Archive games do not change your streak."],
        ["Solo", "Five chapters and 30 challenges about home, shopping, travel and celebrations. Each chapter ends with a Finale: six boards, one answer for each and 50 seconds for all of them. Play at your own pace, earn up to three stars per challenge, offline and without a family profile."],
        ["Christmas", "A special Christmas chapter in Solo: two challenges are free, and Full game opens the rest and its Finale. From December 10 to January 6 the host wears a Santa hat, snow falls, and the music and app icon go festive."],
        ["Your family, your avatar", "Pick an illustration, an emoji or initials. Your name and avatar show on the Duel and Daily Question leaderboards, where you can also see each family's recent duels. Some avatars unlock with achievements."],
        ["Free to play, one-time Full game", "The whole five-chapter campaign is free: finish a chapter and watch one rewarded ad to open the next. The one-time Full game purchase removes ads, gives unlimited Solo hints and daily TV matches, opens the Christmas chapter and the archive, and adds extra avatars and emoji. One Solo hint a day is free."],
      ],
      gameLanguage: "Choose English or Polish in Settings. Each board totals 100 points; the points are game values, not poll results. Solo and bot matches work offline. Online play requires internet and signing in to Game Center on iPhone or Play Games on Android. Playing on a TV needs a Google Cast device, or AirPlay on iPhone. Rewarded ads require internet.",
      footerName: "Family Showdown",
      linksTitle: "Support and privacy",
      support: "Get support",
      privacy: "Privacy policy",
    },
    family: {
      title: "Family Showdown",
      subtitle:
        "Support and privacy policy for the iPhone app (published in Poland as Familijna Gra) and the Android app (published in Poland as Co Ludzie Powiedzą?).",
      contactTitle: "Contact",
      contactBeforeEmail: "If you have a problem with the game or a question about your data, email ",
      deleteTitle: "Delete your data",
      deleteIntro: "How to delete your data in Family Showdown: “Co Ludzie Powiedzą?” on Google Play and Familijna Gra on iPhone, both by Paweł Janeczek. You can delete your whole online profile, or only part of your data, such as your match history.",
      deleteStepEmailBefore: "Email ",
      deleteStepEmailAfter: " with the subject “Delete my data”.",
      deleteSteps: [
        "Write your family name, whether you play on Android or iPhone, and the language you play in. Say whether you want everything deleted or only part of your data.",
        "We may ask for a screenshot of the app's settings with your family name, to confirm the profile is yours.",
        "We delete the data within 30 days and confirm by email.",
      ],
      deleteRemoved: "What we delete: your online profile (family name, avatar and family ID), the hashed Play Games or Game Center identifier, your ranking points and number of matches, and your family name and avatar in saved duel results. On iPhone we also remove your name reservation and ranking record from the app's public iCloud database.",
      deleteKept: "What we keep: results of matches already played stay in your opponents' match history so their ranking stays correct, without your family name and avatar. Anonymous answer statistics and question ratings cannot be linked to you and are kept. Analytics, crash and ad data are kept by Google under its own retention rules and are not linked to your family name. Copies in our providers' backups disappear when those backups expire.",
      deleteDevice: "Data on your device (Solo progress, settings, family name) is deleted when you uninstall the app or clear its storage. Your Google Play Games and Game Center accounts are managed by Google and Apple in their own settings.",
      privacyTitle: "Privacy Policy",
      updated: "Last updated: December 31, 2026",
      appliesTo: "Applies to the Android app and to iPhone app version",
      ownerTitle: "Who is responsible for the app",
      ownerBeforeEmail:
        "Family Showdown (in Poland: Familijna Gra on iPhone and Co Ludzie Powiedzą? on Android) is operated by Paweł Janeczek. For privacy questions, contact me at ",
      androidTitle: "iPhone and Android apps",
      android:
        "This policy covers the iPhone app Familijna Gra (English edition: Family Showdown) and the Android app published on Google Play as Co Ludzie Powiedzą? (English edition: Family Showdown, package pl.paweljaneczek.familijnagra), both made by the same developer. Both apps share the same game and the same data rules, except where this policy says otherwise. Parts about Apple services (iCloud and CloudKit, Game Center, the App Store, AirPlay, App Tracking Transparency and Apple Location Services) apply only to the iPhone app; on Android, the Google services described in this section take their place.",
      androidFeatures:
        "The Android app offers the same game as the iPhone app: Solo, Duels online and against a bot, the Daily Question, question ratings, playing on a TV through Google Cast and the “Someone's waiting” banner. The sections about them apply to both apps, with the differences described in this section. Online Duels on Android work as described in the next paragraph, instead of the Game Center and CloudKit parts of “Data needed for the game”; the app does not use iCloud. Your family name and avatar are stored on your Android device and, once you play online, also in your online profile. Solo campaign progress, Daily Question results and streak, hints, unlocked avatars, settings and Full Game ownership are stored on the device. Playing on a TV works as described in “Playing on a TV (Google Cast)”; on Android 17 and later the app asks for the Nearby devices permission to find Cast devices on your Wi-Fi network, and you can change it in Android settings. AirPlay is not available on Android.",
      androidDuels:
        "Duels against the bot run only on your device and send nothing to us. Online Duels require signing in to Play Games. When you play online, the app asks Google for a one-time Play Games authorization code and sends it to our service run by Convex, Inc. in the United States. The service checks the code with Google, receives your Play Games player ID, keeps only a keyed one-way hash of it, and issues a short-lived token that proves who is playing. The app also saves your family name and avatar in your profile in the same service, with a random family ID that stays the same when you change the name. A name can belong to only one family, so nobody else can play under yours. Matches are run by our game server, hosted in Germany. The app sends it the token, your language pool, the answers you type and your other moves, the app version, and the identifiers of questions you played recently, so they are not repeated. The server checks the answers and keeps a match only in memory while it is played; its logs contain no tokens or typed answers. Your opponent, who may play on an iPhone or on Android, sees your family name, avatar and the answers you type during the match. After each match the server saves the result in Convex: both families' names, avatars and family IDs, the hashed player identifiers, the platform (iPhone or Android), the language pool, the question pack, the time, the score and how the match ended. These results make up the online ranking (ranking points and number of matches) and each family's match history. Other players can see your family name, avatar and ranking points on the leaderboard, and the recent duels of each family. Convex and the hosting provider of the game server handle your device's IP address to provide the connection.",
      androidPlayGames:
        "Google Play Games Services is used for sign-in, achievements and Daily Question leaderboards. If you use a Play Games profile, Google signs you in and the app receives your Play Games player ID and gamer name; the name is shown in the app's settings. Achievements are reported to Play Games and assigned to your Play Games profile. To keep achievement progress with the right profile, the app stores the player ID on your device. For online Duels, Google confirms the player ID to our service as described above, and we keep only its hash. In the Daily Question, your best streak and your daily and weekly scores are reported to Play Games leaderboards instead of Game Center. If you have an online profile, the score carries a short key derived from your family ID, so the leaderboards can show your family name and avatar from your online profile instead of your gamer name. Other players can see these entries. The Friends view asks for Play Games permission to see your friends list, which the app uses only on your device. Daily Question reminders are local notifications scheduled on your device and send nothing to us. Who can see your Play Games profile and achievements depends on your Play Games settings. Solo works without signing in.",
      androidPurchases:
        "The Full Game is a one-time purchase handled by Google through Google Play Billing. We do not receive card details or a billing address. The app checks with Google Play whether the purchase is active, confirms it with Google Play and stores that information on the device; it does not read the original purchase date. Google Play may also show its own review prompt in the app; we do not learn whether it was shown or what you wrote.",
      androidAds:
        "Rewarded ads work as described in “Ads”, through Google AdMob for Android with the same Google consent form (Settings → Privacy choices) and the same parental-guidance content limit. Instead of Apple's advertising identifier, Google may use the Android advertising ID according to your privacy choices. You can reset or delete it in Android settings (Privacy → Ads, or Google → Ads on some devices).",
      androidAnalytics:
        "Firebase Analytics and Crashlytics work as described in “Analytics and diagnostics”: Analytics starts disabled, every Google consent type is denied by default, and Analytics is enabled only when Google's consent signal allows it. On Android, Firebase Analytics does not collect the advertising ID or the Android ID; it uses an app instance identifier. Google Analytics may record Google Play purchase events with the product identifier and price instead of App Store ones. We do not send entered answers, family names, player identifiers or card details to Firebase.",
      androidStats:
        "Answer statistics and question ratings go to the same Convex service under the rules in “Answer statistics and question ratings”. They contain no Play Games, Google account, device or match identifier. The “Someone's waiting” banner works as described in “Someone's waiting alerts”, except that instead of Apple's Game Center identity proof the app sends the short-lived token described above, so the service keeps only the hashed Play Games player ID, the language pool and the time. Like the iPhone app, the Android app downloads question, Daily Question and Solo campaign updates from our content server on Cloudflare; these requests contain no player data, and Cloudflare handles the connection's IP address to deliver them.",
      androidStorage:
        "You can remove the Android app's data by uninstalling the app or clearing its storage in Android settings. If Android backup is on, Android may include the app's local data (such as the family name, avatar, Solo progress and settings) in your device backup in your Google account; you manage it in Android backup settings. Google manages your Google account and Play Games data in its own settings, where you can also delete this game's Play Games data. Uninstalling the app does not delete your online profile, ranking or match history; to have them deleted, email me at the address in “Who is responsible for the app”. Results of matches already played may remain in the match history of your opponents.",
      androidLinksBefore: "Read more in the ",
      androidGoogleLink: "Google Privacy Policy",
      androidPlayGamesLink: "Play Games profile privacy settings",
      androidPlayGamesUrl: "https://support.google.com/googleplay/answer/3129346?hl=en",
      androidFirebaseLink: "Firebase privacy documentation",
      androidAdsLink: "Google's policy on how it uses data from apps that use its services",
      androidLinksAnd: " and ",
      gameDataTitle: "Data needed for the game",
      gameDataOne:
        "Your family name and family avatar are stored locally on your device. The avatar is an illustration, an emoji or initials on a colored background, chosen from a fixed list in the app; the app does not use photos. If you use iCloud, the app saves your profile in CloudKit and reserves the name in a public database so another family cannot choose it. The reservation stores the name, the avatar and a family ID: a one-way hash of your iCloud account identifier in this app, which stays the same when you change the name. Apple's Game Center signs you in for online Duels and is used for achievements and leaderboards.",
      gameDataTwo:
        "Duels against the bot run only on your device and send nothing to us. Online Duels are run by our game server, hosted in Germany, with our service run by Convex, Inc. in the United States. When you play online, the app sends Apple's Game Center identity proof to Convex. The service checks it with Apple's certificates, keeps only a keyed one-way hash of your Game Center identifier, and issues a short-lived token that proves who is playing. The app copies your family name and avatar to your profile in Convex. If you use iCloud, the app also writes a one-way hash that links the profile to your own record in CloudKit, and Convex reads it there to confirm that the profile belongs to your iCloud account; the profile then uses your iCloud family ID. Without iCloud the profile gets a random family ID. A name can belong to only one family. The app sends the game server the token, your language pool, the answers you type and your other moves, the app version, and the identifiers of questions you played recently, so they are not repeated. The server checks the answers and keeps a match only in memory while it is played; its logs contain no tokens or typed answers. Your opponent, who may play on an iPhone or on Android, sees your family name, avatar and the answers you type during the match. Convex and the hosting provider of the game server handle your device's IP address to provide the connection.",
      gameDataThree:
        "After each online match the server saves the result in Convex: both families' names, avatars and family IDs, the hashed player identifiers, the platform (iPhone or Android), the language pool, the question pack, the time, the score and how the match ended. These results make up the online ranking (ranking points and number of matches) and each family's match history. Other players can see your family name, avatar and ranking points on the leaderboard, and the recent duels of each family. To carry the ranking over from earlier app versions, Convex copies the ranking records of the public CloudKit database (family name, avatar, points and number of counted matches) and adds your earlier points to your profile once it is linked to your iCloud account. Match history saved in CloudKit by earlier versions stays there, and the app still shows it. Solo campaign progress, hints, unlocked avatars and Full Game ownership are stored locally on the device. Achievements are reported to Game Center and assigned to your Game Center account. Transfers to the United States are covered by the EU Standard Contractual Clauses in Convex's data processing terms.",
      analyticsTitle: "Analytics and diagnostics",
      analytics:
        "We use Firebase Analytics to understand screen usage and game actions, and Firebase Crashlytics to diagnose crashes and errors. Analytics collection starts disabled. The app updates Google’s consent information at launch and enables Analytics only when Google reports that Analytics storage was granted or that this consent requirement does not apply. A missing or unconfigured signal leaves Analytics disabled. Where Google requires a privacy choice, the same Google form handles advertising and Analytics choices; you can reopen it in the app settings under “Privacy choices”. Refusing Analytics does not prevent playing the game. Crashlytics diagnostics remain enabled separately. These services may process an installation identifier, device, operating system and app information, usage events (including ad and purchase events and estimated ad revenue), and diagnostic data. Google Analytics derives a general location from a masked IP address; the app does not use Apple Location Services. Google Analytics may also record App Store purchase events with the product identifier and price. We do not send entered answers, family names, player identifiers, card details, or Apple transaction identifiers to Firebase.",
      googleBeforeLink: "Read more about Firebase data processing in ",
      googleLink: "Google's documentation",
      adsTitle: "Ads",
      ads:
        "In Solo, one hint per day is free; you can choose to watch a rewarded ad for another hint, to open the next chapter, or to skip a lost minigame or fans' run. Full Game owners use these without ads. Google AdMob starts when you request a rewarded ad; Google’s consent service also runs at launch and when you open privacy choices. Google may process your IP address (to estimate general location), app- or developer-scoped device identifiers, information about ads shown and interactions with them, and diagnostic and performance data to show ads, measure them, and prevent fraud. The app does not request App Tracking Transparency permission and does not obtain an authorized advertising identifier (IDFA). Where required, Google’s form gathers a privacy choice before an ad request. The app requests an ad only when Google’s SDK permits it. A refusal may still allow limited ads, and does not itself earn a reward. A hint or other reward is granted only when the ad reports the reward was earned. No ad, early dismissal, or no reward means no reward. Where available, you can change your choice in Settings → Privacy choices. In US states covered by Google’s US state regulations message, Privacy choices opens the form where you can opt out of the sale or sharing of your personal information for advertising. We ask Google to limit ads to a parental-guidance content rating and apply category blocks; these filters cannot guarantee that every ad suits every audience. We do not share entered answers, family names, or player identifiers with Google AdMob.",
      adsBeforeLink: "Read more about how Google uses data in ",
      adsLink: "Google's policy",
      purchasesTitle: "In-app purchases",
      purchases:
        "The Full Game purchase is handled by Apple through the App Store. We do not receive card details or a billing address. The app checks with the App Store whether the purchase is active and stores that information on the device. To recognize early buyers, the app reads the original purchase date from the App Store on the device; this information is not sent to us.",
      liveTitle: "Someone's waiting alerts",
      live:
        "When you search for an online opponent, the app tells our signalling service, run by Convex, Inc. in the United States, that someone is searching in your language pool, so players who have the app open can see an anonymous “Someone's waiting” banner and join the search. To prevent misuse, the app sends Apple's Game Center identity proof. The service checks it with Apple's certificates and keeps only a one-way hash of your Game Center identifier, the language pool and the time. Other players never see who is searching. An entry is deleted when you stop searching, start a match or leave the app, and about 25 seconds after the app stops responding. Counters that limit how often an account can search or join are deleted within two hours. Seeing the banner sends no identifier; as with any online service, Convex processes the connection's IP address to deliver it. You can turn the banner off in Settings. Transfers to the United States are covered by the EU Standard Contractual Clauses in Convex's data processing terms.",
      statsTitle: "Answer statistics and question ratings",
      stats:
        "To improve questions and the list of accepted answers, the app sends anonymous, aggregated answer statistics to our service run by Convex, Inc. in the United States: for each question, the number of attempts and answers, which answer cards were found, and the text of wrong answers in normalized form (lowercase, without diacritics or punctuation). Only guesses made on your device are counted: in Solo, in the Daily Question and in Duels against the bot; in online Duels, our game server may report the guesses of both players. The statistics contain no player, Game Center, iCloud, device or match identifier, and the service keeps only totals per question and per wrong answer, with the time each answer was last seen. After a Duel round and on the Daily Question result you can also rate the question with a thumb up or down. The rating is remembered on your device, so you can change or withdraw it, and only the change is sent: the service keeps just the total of thumbs up and down for each question, with no player, Game Center, iCloud, device or match identifier. Answers longer than 60 characters or containing five or more digits in a row are never sent. As with any online service, Convex processes the connection's IP address to deliver it. Transfers to the United States are covered by the EU Standard Contractual Clauses in Convex's data processing terms.",
      dailyTitle: "Daily Question",
      daily:
        "The day's boards are downloaded from our content server, like question packs; the request contains no player data. Your daily results, streak and reminder settings stay on your device. If you turn on the reminder, the app schedules a local notification on your device and sends nothing to us. When you are signed in to Game Center, your best streak and your weekly Daily Question score are reported to Game Center leaderboards. If your family name is reserved through iCloud, the score also carries a short form of your family ID. This lets the leaderboards show your family name and avatar instead of your Game Center name; the Friends view also shows your Game Center name. Other players can see these entries.",
      tvTitle: "Playing on a TV (Google Cast)",
      tv:
        "When you choose to play on a TV, the app asks for local network access to find Google Cast devices on the same Wi-Fi network and connect to the TV you select. You can change this permission in iPhone Settings. The iPhone sends the state of the game board to the selected TV, including team names and avatars, questions, revealed answers, scores, and round progress. The receiver app on the TV uses this information during the session to display the game.",
      tvAirPlay:
        "If you choose an Apple TV or another AirPlay device instead, the app draws the same game board on your iPhone and iOS sends it to that device through Apple's AirPlay. No receiver app is loaded on the TV and no provider other than Apple is involved.",
      tvProviders:
        "The Google Cast SDK may send a device identifier, diagnostic and performance data, and approximate location information to Google to operate, measure, and improve Cast reliability. Google also says it may collect information about the use of Cast features when the SDK interface is used. The TV loads the receiver app and its assets through Cloudflare and the Google Cast library from Google. These providers handle technical connection data, such as the device’s IP address, when serving these resources. Your Cast-enabled device may have its own settings for sharing usage data and crash reports.",
      tvLinksBefore: "Read more in the ",
      tvGoogleLink: "Google Privacy Policy",
      tvCastDeviceLink: "Cast device privacy settings",
      tvCloudflareLink: "Cloudflare Privacy Policy",
      tvLinksAnd: " and the ",
      tvGoogleUrl: "https://policies.google.com/privacy?hl=en",
      tvCastDeviceUrl: "https://support.google.com/googlecast/answer/6076570?hl=en",
      tvAnalytics:
        "Subject to the settings described in “Analytics and diagnostics”, the app may record TV connection, match start and finish, and free match usage events in Firebase. If you use Game Center, the app may sync achievement progress for TV matches with Game Center.",
      // Policy for app versions 1.8 and 1.9 at /familijna-gra-support/1.8/: the 1.10 text without the Android app.
      policy18: {
        ...familyBefore110En,
        updated: "Last updated: December 7, 2026",
      },
      // Policy for app versions 1.6 and 1.7 at /familijna-gra-support/1.6/: the 1.8 text without question ratings.
      policy16: {
        ...familyBefore110En,
        updated: "Last updated: November 24, 2026",
        ...familyStats16En,
      },
      // Policy for app version 1.5 at /familijna-gra-support/1.5/: the 1.6 text without playing on a TV.
      policy15: {
        ...familyBefore110En,
        updated: "Last updated: November 20, 2026",
        tv: "",
        ...familyStats16En,
      },
      // Policy for app version 1.3 at /familijna-gra-support/1.3/.
      policy13: {
        ...familyBefore110En,
        updated: "Last updated: November 12, 2026",
        tv: "",
        ...familyGameData13En,
        ...familyStats16En,
        daily:
          "The day's boards are downloaded from our content server, like question packs; the request contains no player data. Your daily results, streak and reminder settings stay on your device. If you turn on the reminder, the app schedules a local notification on your device and sends nothing to us. When you are signed in to Game Center, your best streak and your weekly Daily Question score are reported to Game Center leaderboards, where other players can see them with your Game Center name.",
      },
      // Policy for app version 1.2 at /familijna-gra-support/1.2/.
      policy12: {
        ...familyBefore110En,
        ...familyGameData13En,
        updated: "Last updated: November 9, 2026",
        stats: "",
        daily: "",
        tv: "",
      },
      // Policy for app versions 1.1 and 1.1.1 at /familijna-gra-support/1.1/.
      policy11: {
        ...familyBefore110En,
        ...familyGameData13En,
        updated: "Last updated: November 1, 2026",
        live: "",
        stats: "",
        daily: "",
        tv: "",
      },
      // Policy shown at the unversioned URL linked from App Store version 1.0. Empty sections are hidden.
      policy10: {
        ...familyBefore110En,
        ...familyGameData13En,
        title: "Familijna Gra",
        subtitle: "Support and privacy policy for the iPhone app.",
        ownerBeforeEmail: "Familijna Gra is operated by Paweł Janeczek. For privacy questions, contact me at ",
        updated: "Last updated: September 28, 2026",
        gameDataThree: "",
        analytics:
          "We use Firebase Analytics to understand screen usage and game actions, and Firebase Crashlytics to diagnose crashes and errors. These services may process an installation identifier, device, operating system and app information, usage events, and diagnostic data. We do not send entered answers, family names, or player identifiers to Firebase. We do not use advertising identifiers or data for cross-app tracking.",
        ads: "",
        purchases: "",
        live: "",
        stats: "",
        daily: "",
        tv: "",
      },
      storageTitle: "Storage and your choices",
      storageBeforeEmail:
        "We keep profile and result data to run the game and show match history. You can remove local data by uninstalling the app; data stored in CloudKit and your online profile, ranking and match history in Convex remain after uninstalling. To ask about your data, correct it, or request its deletion, email ",
      storageAfterEmail:
        ". Apple also manages Game Center and iCloud account data and services through your account settings.",
      changesTitle: "Changes to this policy",
      changes:
        "If the app or its data processing changes, we will update this page and the date above.",
    },
  },
  pl: {
    meta: {
      home: "Portfolio Pawła Janeczka — frontend developera i twórcy aplikacji internetowych oraz na iPhone'a.",
      domalert: "DomAlert — okazje na rynku nieruchomości, porównania cen, zapisane filtry i powiadomienia.",
      lighter: "Wsparcie i polityka prywatności aplikacji Lighter.",
      lighterApp: "Lighter Simulator - zapalniczki 3D, palniki Twin Jet i Studio do własnych projektów na iPhone’a i iPada.",
      beer: "Wsparcie i polityka prywatności aplikacji Symulator Piwa.",
      cachelift: "CacheLift - darmowa aplikacja na Maca. Znajdź pamięć podręczną aplikacji, stare pobrane pliki i pozostałości, sprawdź ryzyko i wybierz, co usunąć.",
      cacheliftPrivacy: "Polityka prywatności CacheLift i CacheLift Lite, w tym dostęp do dysku oraz opcjonalne raporty o użyciu i awariach.",
      family: "Wsparcie i polityka prywatności aplikacji Familijna Gra.",
      familyGame: "Familijna Gra na iPhone’a i Co Ludzie Powiedzą? na Androida - quiz: pytanie dnia, wyzwania Solo, pojedynki online, gra z botem bez internetu i na telewizorze. Zgaduj odpowiedzi i zdobywaj punkty.",
    },
    controls: {
      language: "Język",
      appearance: "Wygląd",
      light: "Jasny",
      dark: "Ciemny",
      back: "Wróć do portfolio",
    },
    home: {
      greeting: "Cześć, jestem Paweł",
      introduction:
        "Tworzę aplikacje internetowe i mobilne — od DomAlert po Familijną Grę na iPhone’a (na Androidzie „Co Ludzie Powiedzą?”) i Lighter na iPhone’a. Na co dzień rozwijam frontend w Inter Cars. Mam ponad dekadę doświadczenia w iOS, Androidzie, aplikacjach webowych i backendzie.",
      projects: "Projekty",
      work: "Doświadczenie",
      connect: "Kontakt",
      domalert: "Wyszukiwanie najlepszych ofert mieszkań i powiadomienia o nowych okazjach.",
      poliswar: "Strategiczna gra wieloosobowa stworzona dla zabawy.",
      lighter: "Zapalniczki 3D, palniki Twin Jet i własne projekty w Studio. Na iPhone’a i iPada.",
      familyTitle: "Familijna Gra",
      family: "Quiz po polsku na iPhone’a, a na Androidzie jako „Co Ludzie Powiedzą?”. Zgaduj popularne odpowiedzi i rywalizuj online lub z botem.",
      cachelift: "Darmowa aplikacja na Maca. Sprawdź, co zajmuje miejsce, i wybierz, co usunąć.",
      experience: [
        {
          organization: "Inter Cars S.A.", role: "Software Engineer", period: "luty 2026 – obecnie",
          description: "Rozwój frontendu w Inter Cars.", href: "https://intercars.eu",
        },
        {
          organization: "Homebrew Hackers Club", role: "CTO", period: "sierpień 2025 – styczeń 2026",
          description: "Odpowiadałem za obszar technologiczny Hacklab, platformy edukacyjnej.", href: "https://hacklab.so",
        },
        {
          organization: "Qbit.", role: "Full Stack Developer", period: "październik 2018 – czerwiec 2024",
          description: "Samodzielnie rozwijałem aplikacje na iOS i Androida, interfejsy webowe w React oraz backend w Django.", href: null,
        },
        {
          organization: "Polidea", role: "Staff Software Engineer", period: "wrzesień 2017 – październik 2018",
          description: "Prowadziłem zespół Android i projekty frontendowe, uczestniczyłem w rekrutacji i mentoringu.", href: null,
        },
        {
          organization: "Polidea", role: "Senior Software Engineer", period: "wrzesień 2014 – wrzesień 2015",
          description: "Prowadziłem projekty iOS i Android oraz wspierałem programistów w architekturze i jakości kodu.", href: null,
        },
        {
          organization: "Polidea", role: "Software Engineer", period: "czerwiec 2012 – wrzesień 2014",
          description: "Tworzyłem aplikacje iOS w Objective-C i integrowałem je z usługami backendowymi przez REST API.", href: null,
        },
        {
          organization: "Asseco Business Solutions SA", role: "Programista iOS/Android", period: "grudzień 2011 – czerwiec 2012",
          description: "Rozwijałem wewnętrzne aplikacje iOS i Android w Objective-C i Javie.", href: null,
        },
      ],
    },
    cachelift: {
      title: "CacheLift",
      eyebrow: "Darmowa aplikacja na macOS",
      headline: "Odzyskaj miejsce na swoim Macu",
      introduction: "Pamięć podręczna aplikacji, zapomniane pliki i pozostałości z czasem zapełniają dysk. CacheLift zbiera je w jednym miejscu, wyjaśnia, czym są, i pozwala Ci zdecydować, co usunąć.",
      download: "Pobierz na macOS",
      downloadSoon: "Pobieranie już wkrótce",
      downloadStatus: "Przygotowuję pierwszą wersję do publicznego pobrania.",
      requirements: "Wymaga macOS 14 lub nowszego.",
      highlights: ["Za darmo", "Bez zakładania konta", "Podgląd przed usunięciem"],
      iconAlt: "Ikona CacheLift z białymi warstwami unoszącymi się na turkusowym tle",
      howTitle: "Zobacz więcej. Zyskaj miejsce.",
      steps: [
        { title: "Znajdź pozostałości", description: "Przeskanuj Maca i zobacz, które pliki zajmują miejsce, z podziałem na kategorie i rozmiary." },
        { title: "Sprawdź szczegóły", description: "Przeczytaj, czym jest każdy element, dlaczego został znaleziony i co może oznaczać jego usunięcie." },
        { title: "Wybierz, co usunąć", description: "Zaznacz konkretne elementy i przejrzyj operacje przed potwierdzeniem. Tryb próbny pozwala podejrzeć przebieg czyszczenia." },
      ],
      galleryTitle: "Aplikacja",
      galleryDescription: "Skan grupuje pliki, oznacza ryzyko i pokazuje polecenie, które uruchomi się po potwierdzeniu.",
      screenshots: [
        {
          image: "scan",
          title: "Polecenie, które wykona czyszczenie",
          description: "Panel podaje nazwę elementu, ryzyko i polecenie, które CacheLift uruchomi po potwierdzeniu.",
          alt: "CacheLift z wybranymi symulatorami iOS. Panel dla Runtime iOS 26.5 pokazuje ostrzeżenie i polecenie xcrun simctl runtime delete.",
        },
        {
          image: "dark",
          title: "Miejsce zajęte przez symulatory",
          description: "Środowiska i urządzenia są na liście z rozmiarem, każde oznaczone jako Ostrożnie. Przy wybranym środowisku widać, że usunięcie oznacza ponowne pobranie z Xcode.",
          alt: "CacheLift z listą środowisk i urządzeń symulatora iOS, rozmiarami i oznaczeniem Ostrożnie. Wybrane jest środowisko Runtime iOS 26.5.",
        },
        {
          image: "review",
          title: "Nic nie znika bez potwierdzenia",
          description: "Podsumowanie pokazuje zaznaczenie, miejsce do odzyskania i tryb próbny, który niczego nie usuwa.",
          alt: "Arkusz podsumowania CacheLift dla 22,1 GB z czterech elementów oznaczonych jako Ostrożnie, z opcją trybu próbnego oraz przyciskami Anuluj i Wyczyść",
        },
      ],
      featuresTitle: "Codzienne porządki i mniej oczywiste pozostałości",
      features: [
        { title: "Pamięć podręczna aplikacji i przeglądarek", description: "Znajdź nagromadzone pliki pamięci podręcznej przeglądarek i aplikacji, pliki tymczasowe oraz stare logi." },
        { title: "Pobrane pliki i stare instalatory", description: "Przejrzyj stare pobrane pliki i instalatory, które mogą już nie być potrzebne." },
        { title: "Nieużywane aplikacje i ich pozostałości", description: "Sprawdź aplikacje, z których być może już nie korzystasz, i dane pozostawione po odinstalowanych programach. To sugestie do Twojej oceny." },
        { title: "Miejsce także na Twoje projekty", description: "Jeśli korzystasz z narzędzi programistycznych, sprawdź dane Xcode, git worktree, pamięć podręczną pakietów, dane narzędzi AI, Dockera i bazy danych." },
        { title: "Pasek menu i harmonogram", description: "CacheLift może zostać na pasku menu i pokazywać wolne miejsce. Gdy jest otwarty, bezpieczne elementy mogą być usuwane codziennie lub co tydzień. Powiadomienie pojawia się tylko wtedy, gdy coś zostało usunięte." },
      ],
      controlTitle: "Ty decydujesz",
      controlDescription: "Duży plik nie musi być zbędnym plikiem. Każdy element możliwy do usunięcia ma poziom ryzyka, który pomaga ocenić skutki czyszczenia.",
      risks: [
        { title: "Bezpieczne", description: "Zwykle odtwarza się automatycznie albo zostało rozpoznane jako stare lub osierocone." },
        { title: "Ostrożnie", description: "Może wymagać ponownego zbudowania lub pobrania albo jest sugestią, którą warto sprawdzić." },
        { title: "Niebezpieczne", description: "Może zawierać pracę, archiwa, kopie urządzeń lub dane baz, które możesz utracić." },
      ],
      deletionNote: "Większość operacji trwale usuwa pliki lub dane. Same aplikacje są przenoszone do Kosza. Sprawdź zaznaczone elementy i zachowaj kopię ważnych danych.",
      accessTitle: "Wybierz zakres dostępu",
      accessDescription: "Pełny dostęp do dysku jest opcjonalny. Przyznaj go, aby uwzględnić chronione lokalizacje, lub pomiń i przeskanuj miejsca dostępne według macOS. Biblioteka zdjęć i inne osobiste biblioteki mogą być pokazywane informacyjnie, bez możliwości ich usunięcia.",
      supportTitle: "Pytania lub pomysły?",
      supportDescription: "Twórcą CacheLift jest Paweł Janeczek. Napisz, jeśli masz pytanie lub sugestię.",
      contact: "Napisz do twórcy",
      privacy: "Polityka prywatności",
      footerName: "CacheLift · Paweł Janeczek",
    },
    cacheliftPrivacy: {
      title: "Polityka prywatności CacheLift",
      updated: "Ostatnia aktualizacja 1 grudnia 2026 r.",
      editions: "Ta polityka dotyczy CacheLift, czyli wersji DMG podpisanej certyfikatem Developer ID i dostępnej na tej stronie, oraz CacheLift Lite, darmowej wersji z Mac App Store, która działa w piaskownicy systemu macOS.",
      sections: [
        {
          title: "Co zostaje na Twoim Macu",
          paragraphs: [
            "Obie wersje skanują i czyszczą pliki na Twoim Macu. CacheLift Lite prosi o wybranie dysku startowego (zwykle Macintosh HD) w oknie wyboru systemu macOS. Aplikacja zapisuje to uprawnienie na Macu na potrzeby kolejnych skanów.",
            "Żadna z wersji nie ma kont ani reklam i nie śledzi Cię w innych aplikacjach ani na stronach internetowych. CacheLift nie dodaje do raportów ścieżek do plików, nazw plików, folderów i projektów, nazw aplikacji znalezionych na dysku, nazw woluminów, hostów i kont, tekstu z pola filtrowania ani komunikatów skanowania lub czyszczenia. Ślad stosu awarii wygenerowany przez system może zawierać ścieżkę, jeśli macOS obsługiwał ją w chwili awarii.",
          ],
        },
        {
          title: "Zgoda na wysyłanie raportów",
          paragraphs: [
            "Anonimowe raporty o użyciu i awariach są domyślnie wyłączone. Aplikacja nie wysyła nic do Firebase, dopóki nie wybierzesz „Share Reports” przy pierwszym uruchomieniu albo nie włączysz opcji „Share anonymous usage and crash reports” w ustawieniach. Wybierz „Don't Share”, aby pozostawić raporty wyłączone. W każdej chwili możesz zatrzymać wysyłanie tym samym przełącznikiem.",
            "Raporty mogą wysyłać tylko wydanie CacheLift podpisane certyfikatem Developer ID i wersja CacheLift Lite z podpisem Mac App Store. Kompilacje deweloperskie i lokalne nie wysyłają raportów. Aplikacja nie przesyła raportów o awariach sprzed udzielenia zgody.",
          ],
        },
        {
          title: "Co zawierają raporty",
          paragraphs: [
            "Raporty o użyciu zawierają wersje aplikacji i macOS, architekturę procesora, informacje o uruchomieniach i aktualizacjach, użytych funkcjach, wybranych ustawieniach oraz wynikach skanowania i czyszczenia. Wyniki obejmują czasy, liczby, przedziały rozmiarów, stan pełnego dostępu do dysku oraz oznaczenia skanerów, ryzyka i błędów z ustalonej listy. CacheLift Lite może też zgłosić, że przyznano dostęp do dysku startowego.",
            "Raporty o awariach zawierają ślad stosu, wersję aplikacji, wersję macOS i model urządzenia. Raporty o nieudanych skanach i operacjach zablokowanych przez zabezpieczenia zawierają tylko ustalone oznaczenie błędu i, jeśli jest dostępny, identyfikator skanera.",
          ],
        },
      ],
      googleTitle: "Kto otrzymuje raporty",
      google: "Raporty trafiają do usług Google Firebase Analytics i Firebase Crashlytics. Firebase zbiera też standardowe zdarzenia, takie jak rozpoczęcie sesji i wyświetlenia ekranów, oraz identyfikator instalacji generowany przez Firebase, wersję systemu, model urządzenia i język. Według Google adres IP służy do ustalenia przybliżonej lokalizacji, po czym jest odrzucany. CacheLift nie przekazuje identyfikatora użytkownika, sprzętu ani identyfikatora reklamowego i ma wyłączoną personalizację reklam.",
      googleLink: "Prywatność i bezpieczeństwo w Firebase",
      contactTitle: "Kontakt",
      contactBeforeEmail: "W sprawach prywatności napisz do Pawła Janeczka na adres ",
    },
    domalert: {
      title: "DomAlert",
      eyebrow: "Wyszukiwanie nieruchomości",
      introduction:
        "DomAlert zbiera ogłoszenia w jednym miejscu i wyróżnia oferty tańsze od podobnych nieruchomości w okolicy. Pomaga znaleźć okazję, śledzić zmiany cen i dowiedzieć się o nowych ofertach pasujących do wybranych kryteriów.",
      visit: "Otwórz domalert.pl",
      socialTitle: "Śledź DomAlert",
      showcaseTitle: "DomAlert w praktyce",
      showcase: [
        ["Wypatrz okazję", "Przy ofercie widać cenę za metr kwadratowy i porównanie z podobnymi nieruchomościami w okolicy."],
        ["Zobacz pełny obraz", "Widok nieruchomości łączy ogłoszenie, lokalizację, historię ceny i porównywalne oferty."],
        ["Porównaj oferty", "Oferty z okolicy można przejrzeć obok siebie, od razu widząc różnicę względem lokalnej średniej."],
      ],
      exampleLabel: "Przykład z DomAlert",
      cheaperLabel: "taniej niż w okolicy",
      dealsLabel: "2 okazje",
      lowerLabel: "taniej",
      offerImageAlt: "Ilustracja nieruchomości na mapie z DomAlert",
      appImageAlt: "Widok oferty w DomAlert ze szczegółami, mapą i historią ceny",
      nearbyImageAlt: "Ilustracja nieruchomości z okolicy",
      featuresTitle: "Co potrafi",
      features: [
        ["Ogłoszenia w jednym miejscu", "Przeglądaj nowe oferty zbierane z popularnych polskich portali nieruchomości."],
        ["Wyszukiwanie lokalizacji", "Szukaj w wybranych miejscach nieruchomości pasujących do Twoich kryteriów."],
        ["Okazje cenowe", "Porównuj cenę za metr kwadratowy z podobnymi ofertami w okolicy."],
        ["Historia ceny", "Sprawdź, jak zmieniała się cena konkretnego ogłoszenia."],
        ["Zapisane filtry i oferty", "Zachowaj interesujące wyszukiwania i ogłoszenia, żeby szybko do nich wrócić."],
        ["Powiadomienia", "Wybierz alerty e-mail, SMS lub web push o nowych ofertach i zmianach — od razu albo w codziennym podsumowaniu."],
      ],
    },
    lighter: {
      title: "Wsparcie Lighter",
      aboutTitle: "O aplikacji",
      about:
        "Lighter to realistyczna wirtualna zapalniczka na iPhone'a zbudowana w SwiftUI i CoreMotion. Płomień reaguje na ruch urządzenia, a aplikacja oferuje różne motywy i sterowanie gestami.",
      featuresTitle: "Najważniejsze funkcje",
      features: [
        ["Ruch płomienia", "Płomień reaguje na przechylenie i ruch urządzenia w czasie rzeczywistym."],
        ["Kolekcja zapalniczek", "Wybieraj spośród motywów, takich jak Classic Silver, Gold Plated, Magma Style i Antique Brass."],
        ["Dźwięk i animacje", "Efekty dźwiękowe i animacje krzesiwa zwiększają realizm."],
        ["Integracja z latarką", "Latarka urządzenia synchronizuje się ze stanem płomienia."],
        ["Sterowanie gestami", "Przesuń, by otworzyć pokrywkę, zakręć krzesiwem, a potem dotknij lub zamknij, by zgasić płomień."],
        ["Działa offline", "Korzystaj z zapalniczki bez połączenia z internetem."],
      ],
      contactTitle: "Kontakt z pomocą",
      contact: "Masz problem z aplikacją lub pomysł na nowy motyw? Napisz do mnie.",
      email: "E-mail",
      privacyTitle: "Polityka prywatności",
      privacyUpdated: "Ostatnia aktualizacja: 4 listopada 2026 r.",
      privacyBeforeLink:
        "Lighter korzysta z Firebase Analytics, aby poznawać zbiorcze dane o użyciu funkcji, oraz z Firebase Crashlytics, aby diagnozować awarie i błędy możliwe do obsłużenia. Firebase może przetwarzać dane o urządzeniu, aplikacji, korzystaniu z niej oraz dane diagnostyczne, zgodnie z ",
      privacyLink: "dokumentacją Google dotyczącą prywatności",
      privacyAfterLink: ".",
      privacyUsage:
        "Zdarzenia dotyczące użycia rozróżniają, czy zapalniczka jest wyświetlana w 2D czy 3D, i obejmują takie działania jak otwieranie i zamykanie wieczka oraz zapalanie płomienia.",
      privacyLimits:
        "Lighter nie wysyła do tych usług importowanych obrazów, nazw twórców, nazw motywów ani identyfikatorów rekordów CloudKit. Nie korzysta z identyfikatorów reklamowych ani ze śledzenia między aplikacjami. Własne zdarzenia Lightera nie zawierają ceny ani identyfikatora transakcji. Firebase Analytics może jednak samodzielnie rejestrować zakupy w App Store, w tym produkt i cenę, gdy subskrypcja zostanie kupiona albo odnowiona.",
      privacyPurchases:
        "Lighter Premium to subskrypcja odnawiana automatycznie. Zakup i płatność obsługuje Apple, a Lighter nigdy nie otrzymuje danych płatniczych. Aplikacja sprawdza status subskrypcji na urządzeniu za pomocą StoreKit. Własna analityka Lightera zapisuje tylko, skąd otwarto ekran zakupu i czy zakup się udał, został przywrócony, anulowany, oczekuje lub się nie powiódł.",
      requirementsTitle: "Wymagania",
      requirements: ["iOS 16.0 lub nowszy", "iPhone (do działania fizyki opartej na ruchu potrzebne jest prawdziwe urządzenie)"],
      // Lighter 3.6: zakup jednorazowy i zgoda przed statystykami. Pola powyżej opisują 3.5.4 i zostają pod /lighter-support/.
      v36: {
        about: "Lighter to realistyczna wirtualna zapalniczka na iPhone’a i iPada. Otwórz klapkę, zakręć krzesiwem i patrz, jak płomień reaguje na każde przechylenie. Nie ma w niej prawdziwego ognia.",
        requirements: ["iOS 16.6 lub iPadOS 16.6 albo nowszy", "iPhone lub iPad z czujnikami ruchu, żeby płomień reagował na przechylenie"],
        privacyUpdated: "Ostatnia aktualizacja: 27 grudnia 2026 r. Dotyczy Lightera od wersji 3.6.",
        privacy: [
          ["Kto odpowiada za dane", "Paweł Janeczek, twórca aplikacji. Adres do kontaktu jest powyżej."],
          ["Co zostaje na urządzeniu", "Odczyty czujników ruchu służą tylko do poruszania płomieniem i tłem i nigdy nie są zapisywane ani wysyłane. Projekty ze Studio, użyte w nich zdjęcia i ustawienia są na urządzeniu, chyba że udostępnisz projekt."],
          ["Co zbieramy, jeśli się zgodzisz", "Przy pierwszym uruchomieniu Lighter pyta, czy chcesz udostępniać statystyki użycia i raporty o awariach. Dopóki się nie zgodzisz, nie wysyła ich, a po odmowie działa tak samo. Wybór możesz zmienić w każdej chwili w Ustawieniach. Jeśli się zgodzisz, dane trafiają do Google (Firebase Analytics i Crashlytics) razem z losowym identyfikatorem instalacji. Obejmują otwierane ekrany, działania takie jak otwarcie klapki czy zapalenie płomienia, to, czy zapalniczka była w 2D czy 3D, zapisywanie, usuwanie, udostępnianie i polubienia, dodanie zdjęcia (nigdy samego zdjęcia), prośby o ocenę oraz to, skąd otwarto ekran zakupu i jak zakup się zakończył. Firebase sam dodaje podstawowe informacje: kiedy i jak długo używano aplikacji, model urządzenia, wersje iOS i aplikacji, język, przybliżoną lokalizację ustaloną na podstawie adresu IP oraz zakupy w App Store z produktem i ceną. Raport o awarii opisuje stan aplikacji i urządzenia w chwili awarii. Lighter zgłasza też błędy, które go nie zamknęły, na przykład nieudany zapis, udostępnienie lub zakup, z rodzajem i kodem błędu."],
          ["Czego nie zbieramy", "Statystyki i raporty o awariach nigdy nie zawierają Twoich zdjęć, nazw projektów ani linków. W aplikacji nie ma reklam ani identyfikatora reklamowego i nie śledzimy Cię między aplikacjami ani stronami."],
          ["Udostępnianie i polubienia", "Gdy udostępnisz projekt ze Studio, jego nazwa, wygląd i użyte zdjęcia są zapisywane w Apple iCloud i może je otworzyć każdy, kto ma link. Projekt ze starszej wersji może mieć też nazwę twórcy: wybraną wtedy przez Ciebie albo nazwę urządzenia podaną przez iOS. Wszystko to zostaje tam, dopóki nie wybierzesz przy projekcie „Wyłącz udostępnianie”. Zrób to przed usunięciem projektu, bo usunięcie go z urządzenia nie kasuje tego, co udostępniono. Jeśli projektu nie ma już w Studio, wyślij mi jego link, a go usunę. Link zawiera nazwę projektu. Polubienie zmienia tylko wspólny licznik przy zapalniczce. iCloud łączy te zapisy z Twoim kontem iCloud, ale Lighter nie otrzymuje imienia ani adresu e-mail z tego konta."],
          ["Zakupy", "Lighter Premium to zakup jednorazowy. Płatność obsługuje Apple, a Lighter nigdy nie otrzymuje danych płatniczych. Aplikacja sprawdza na urządzeniu, przez App Store, czy masz ten zakup."],
          ["Kto jeszcze otrzymuje dane", "Google, które przetwarza dla nas statystyki i raporty o awariach jako dostawca Firebase, na serwerach, które mogą być poza Twoim krajem, Apple, które prowadzi iCloud i App Store, oraz Cloudflare, na którego serwerach jest strona widoczna po otwarciu linku w przeglądarce i które otrzymuje wtedy link i adres IP. Danych nie sprzedajemy. Podstawą statystyk i raportów o awariach jest Twoja zgoda."],
          ["Jak zmienić zdanie", "W każdej chwili wyłącz „Pomagaj ulepszać Lightera” w ustawieniach aplikacji. Lighter przestanie wtedy wysyłać statystyki i raporty o awariach."],
          ["Dostęp i usunięcie", "W sprawie dostępu, usunięcia lub wyjaśnień napisz na adres powyżej. Aplikacja nie wie, kim jesteś, więc możemy nie być w stanie odnaleźć Twoich danych. Możesz też złożyć skargę do Prezesa UODO."],
        ],
        privacyGoogle: "Więcej o tym, jak Google obchodzi się z tymi danymi: ",
        privacyGoogleLink: "prywatność i bezpieczeństwo w Firebase",
      },
    },
    beer: {
      title: "Symulator Piwa: wsparcie",
      about: "Symulator Piwa zamienia iPhone’a w kufel: stuknij, aby nalać, przechyl, aby upić łyk. To wizualny żart dla dorosłych, bez prawdziwego napoju.",
      helpTitle: "Pomoc",
      help: [
        ["Piwo się nie leje.", "Ustaw telefon pionowo i stuknij w ekran. Gdy kufel jest pełny albo zbyt mocno przechylony, kran czeka."],
        ["Jak zmienić siłę strumienia?", "Przesuń palec w lewo, żeby lać słabiej, a w prawo, żeby lać mocniej. Przy lewej krawędzi strumień się zatrzymuje."],
        ["Jak nalać z mniejszą pianą?", "Przechyl telefon przed nalaniem, żeby piwo spływało po ściance."],
        ["Nie ma dźwięku.", "Zwiększ głośność. Aplikacja gra także przy wyciszonym telefonie. Jeśli nadal jest cicho, zamknij aplikację i otwórz ją ponownie."],
      ],
      contactTitle: "Kontakt",
      contact: "Coś nie działa albo masz pomysł? Napisz na adres ",
      privacyTitle: "Polityka prywatności",
      privacyUpdated: "Ostatnia aktualizacja: 27 grudnia 2026 r. Dotyczy aplikacji Symulator Piwa (Beer Simulator) na iPhone’a.",
      privacy: [
        ["Kto odpowiada za dane", "Paweł Janeczek, twórca aplikacji. Adres do kontaktu jest powyżej."],
        ["Co zostaje w telefonie", "Odczyty czujnika ruchu służą tylko do poruszania piwem i nigdy nie są zapisywane ani wysyłane. Informacja o tym, które podpowiedzi już znasz, jakie piwo wybrano, czy dźwięk jest wyłączony i czy aplikacja prosiła o ocenę, zostaje w telefonie i znika razem z aplikacją. Zdjęcie kufla powstaje w telefonie i trafia tylko tam, gdzie je wyślesz lub zapiszesz. My go nie dostajemy."],
        ["Co zbieramy, jeśli się zgodzisz", "Przy pierwszym uruchomieniu aplikacja pyta, czy chcesz udostępniać statystyki użycia. Dopóki się nie zgodzisz, niczego nie wysyła, a po odmowie działa tak samo. Jeśli się zgodzisz, korzysta z Google Firebase Analytics i wysyła kilka zdarzeń: pierwsze nalanie, pierwszy łyk, nalanie kolejnego kufla, poznane lub pominięte podpowiedzi, wybrany rodzaj piwa, to, że wysłano lub zapisano zdjęcie kufla (bez samego zdjęcia i bez informacji, dokąd trafiło), oraz to, że poproszono iOS o pokazanie prośby o ocenę. Firebase sam dodaje podstawowe informacje: otwarcie aplikacji i czas korzystania, losowy identyfikator tej instalacji, model telefonu, wersje iOS i aplikacji, język oraz przybliżoną lokalizację ustaloną na podstawie adresu IP."],
        ["Czego nie zbieramy", "Imienia, adresu e-mail, konta, dokładnej lokalizacji, identyfikatora reklamowego ani danych z czujników. W aplikacji nie ma reklam i nie śledzimy Cię między aplikacjami ani stronami."],
        ["Po co", "Wyłącznie po to, żeby sprawdzić, czy łatwo odkryć działanie aplikacji, i ją ulepszać. Podstawą jest Twoja zgoda. Danych nie sprzedajemy."],
        ["Kto jeszcze je otrzymuje", "Google, które przetwarza dane dla nas jako dostawca Firebase, na serwerach, które mogą być poza Twoim krajem, i które jest zobowiązane do ich ochrony w warunkach przetwarzania danych. Nikt poza tym."],
        ["Jak zmienić zdanie", "Zgodę możesz wycofać w każdej chwili. Wyłącz „Udostępniaj statystyki użycia” w menu aplikacji (od wersji 1.1) albo w Ustawieniach: Aplikacje, Symulator Piwa. Aplikacja przestanie wtedy wysyłać statystyki i usunie z telefonu identyfikator instalacji, a po zmianie w Ustawieniach zrobi to, gdy do niej wrócisz."],
        ["Jak długo je trzymamy i jak je usunąć", "Google usuwa dane zdarzeń powiązane z identyfikatorem instalacji najpóźniej po 14 miesiącach. Zbiorcze sumy, które nikogo nie wskazują, mogą zostać dłużej. W sprawie dostępu, usunięcia lub wyjaśnień napisz na adres powyżej. Aplikacja nie wie, kim jesteś, więc możemy nie być w stanie odnaleźć Twoich danych. Możesz też złożyć skargę do Prezesa UODO."],
      ],
      privacyGoogle: "Więcej o tym, jak Google obchodzi się z tymi danymi: ",
      privacyGoogleLink: "prywatność i bezpieczeństwo w Firebase",
    },
    lighterApp: {
      title: "Lighter Simulator",
      eyebrow: "2D i 3D · iPhone i iPad",
      headline: "Unieś płomień.",
      introduction: "Otwórz klapkę, zakręć kółkiem i patrz, jak płomień reaguje na każdy ruch. Obracaj zapalniczki w 3D, wypróbuj palnik Twin Jet albo stwórz własną zapalniczkę w Studio.",
      download: "Pobierz w",
      availability: "iPhone i iPad · iOS / iPadOS 16.6 lub nowszy · Bezpłatnie, z opcjonalnym Premium",
      highlights: ["Zapalniczki 3D", "Palniki Twin Jet", "Studio 2D i 3D"],
      heroAlt: "Zrzut z App Store: Lighter Simulator z otwartą zapalniczką o fakturze lawy i rozświetlonym płomieniem",
      videoEyebrow: "Zobacz ją w ruchu",
      videoTitle: "Mały płomień. Dużo zabawy.",
      videoDescription: "Obejrzyj film z App Store, a potem odkryj najnowsze zapalniczki i narzędzia w aplikacji. Włącz dźwięk, by usłyszeć klapkę i krzesiwo.",
      videoLabel: "Film prezentujący Lighter Simulator z App Store",
      videoFallback: "Pobierz film prezentujący aplikację",
      features: [
        ["Obejrzyj ją z każdej strony", "Obracaj zapalniczkę w 3D, otwieraj klapkę i obserwuj płomień reagujący na przechylenie. Wypróbuj Wulkaniczną skorupę, Żywy mech, Złotego smoka i inne motywy."],
        ["Przytrzymaj, by zapalić Twin Jet", "Naciśnij i przytrzymaj przycisk palnika, by uruchomić dwa strumienie ognia. Wybierz gotowy palnik albo zaprojektuj własny w Studio."],
        ["Stwórz własną w Studio", "Wybierz 2D lub 3D, krzesiwo lub Twin Jet. Dobierz wykończenie, kolory metalu i płomień. Użyj zdjęć w projekcie 2D i udostępnij swoje zapalniczki linkiem."],
      ],
      premium: "Większość zapalniczek, wszystkie tła i Studio są bezpłatne. Lighter Premium to opcjonalny zakup w aplikacji, który odblokowuje wszystkie skórki Premium. Udostępnianie projektów wymaga iCloud.",
      howTitle: "Otwórz. Zapal. Poczuj.",
      howSubtitle: "Gesty, dźwięk i haptyka.",
      steps: [
        ["Otwórz klapkę", "Otwieraj i zamykaj klapkę gestem. Na obsługiwanych urządzeniach usłyszysz mechaniczne dźwięki i poczujesz haptykę."],
        ["Zapal płomień", "Zakręć kółkiem krzesiwa, by posypały się iskry i zapalił się płomień. W palniku Twin Jet naciśnij i przytrzymaj przycisk."],
        ["Ruszaj się razem z nim", "Płomień reaguje na przechylenie i ruch urządzenia w czasie rzeczywistym. Zamknij klapkę, by go zgasić."],
      ],
      galleryTitle: "Zrób ją po swojemu",
      galleryDescription: "Aktualne zrzuty z App Store: zapalniczki 3D, Studio, projekty ze zdjęć i katalog 34 gotowych zapalniczek.",
      screenshots: [
        { image: "3d", title: "Z każdej strony", description: "Obracaj zapalniczkę w 3D i sprawdź, jak działają jej klapka, kółko i płomień.", alt: "Zrzut z App Store prezentujący trójwymiarową zapalniczkę" },
        { image: "studio-3d", title: "Twoja zapalniczka 3D", description: "Wybierz model i wykończenie, zmień kolory obudowy i wkładu, a potem dopasuj płomień.", alt: "Edytor Studio z opcjami tworzenia własnej zapalniczki 3D" },
        { image: "themes", title: "Znajdź ulubioną", description: "34 zapalniczki: polerowane metale, barwne wzory, skórki 3D i palniki Twin Jet.", alt: "Katalog motywów Lightera z siatką gotowych zapalniczek" },
        { image: "tilt", title: "Podążaj za płomieniem", description: "Przechyl urządzenie i obserwuj, jak płomień ugina się i migocze przy każdym ruchu.", alt: "Zrzut z App Store pokazujący reakcję płomienia na przechylenie urządzenia" },
        { image: "studio", title: "Zacznij od zdjęcia", description: "Ustaw zdjęcie jako teksturę obudowy 2D lub tło. Dostosuj płomień, poświatę i cienie.", alt: "Edytor Studio pokazujący zdjęcie użyte jako własna tekstura zapalniczki" },
        { image: "likes", title: "Polub i udostępnij", description: "Polub ulubione motywy z katalogu i wyślij znajomym link. Możesz też udostępniać własne projekty ze Studio.", alt: "Zrzut z App Store prezentujący polubienia i udostępnianie motywów" },
      ],
      note: "Płomień jest symulacją służącą do rozrywki. To nie jest prawdziwy ogień.",
      linksTitle: "Pomoc i prywatność",
      support: "Pomoc i kontakt",
      privacy: "Polityka prywatności",
    },
    familyGame: {
      title: "Familijna Gra",
      eyebrow: "Quiz po polsku · iPhone i Android",
      headline: "A Ty co wpiszesz?",
      introduction: "Co najczęściej zabierasz na plażę? Jaki składnik kładziesz na pizzę? Zgaduj popularne odpowiedzi, odkrywaj tablicę i zdobywaj punkty dla swojej rodziny. Graj solo, przeciwko innej rodzinie albo wszyscy razem przed telewizorem w kolorowym quizie w klimacie teleturnieju.",
      download: "Pobierz w",
      storeUrl: "https://apps.apple.com/pl/app/familijna-gra-quiz/id6805541234",
      playDownload: "Pobierz z",
      playUrl: "https://play.google.com/store/apps/details?id=pl.paweljaneczek.familijnagra&hl=pl",
      availability: "Za darmo, z zakupem w aplikacji · iOS 17 lub nowszy · Android 8.0 lub nowszy · Polski App Store i Google Play",
      androidName: "Co Ludzie Powiedzą?",
      footerAndroidName: "Co Ludzie Powiedzą?",
      highlights: ["Pytanie dnia", "Kampania Solo", "Pojedynki online", "Gra na telewizorze"],
      heroImage: "guess",
      heroAlt: "Grafika Familijnej Gry z prowadzącym i tablicą odpowiedzi na pytanie o rzeczy zabierane na plażę",
      video: {
        src: "/videos/familijna-gra/preview-pl-1.11.mp4",
        poster: "/images/familijna-gra/preview-pl-1.11.webp",
        label: "Film prezentujący Familijną Grę",
        fallback: "Pobierz film prezentujący grę",
      },
      howTitle: "Jedna tablica. Mnóstwo skojarzeń.",
      howSubtitle: "Do pięciu rund. Każda odpowiedź się liczy.",
      steps: [
        ["Zgaduj odpowiedzi", "Wpisz swój pomysł. Trafienie odsłania miejsce na tablicy i dodaje punkty do banku rundy."],
        ["Pilnuj szans", "W pojedynku po trzech pomyłkach lub po upływie czasu rywal ma jedną próbę przejęcia całego banku. Jedna odpowiedź może odwrócić losy rundy."],
        ["Wygraj dla swojej rodziny", "W rundach 3 i 4 bank liczy się półtora raza, a w piątej podwójnie. Mecz kończy się wcześniej, gdy prowadzenia nie da się odrobić, a przy remisie rozstrzyga dogrywka."],
      ],
      galleryTitle: "Zajrzyj do gry",
      galleryDescription: "Pojedynki online i z botem, gra na telewizorze, kampania Solo ze świątecznym rozdziałem oraz pytanie dnia z archiwum.",
      screenshots: [
        { image: "solo", title: "Twoja przygoda Solo", description: "Pięć rozdziałów i 30 wyzwań na jednej przewijanej mapie, z Finałem na końcu każdego rozdziału.", alt: "Grafika z App Store: prowadzący i mapa Solo rozdziału Dom pełen skojarzeń z bramką Finału" },
        { image: "tv", title: "Zagrajcie na telewizorze", description: "Tablica trafia na duży ekran, a telefon staje się pilotem prowadzącego.", alt: "Grafika z App Store: tablica gry na telewizorze i telefon jako pilot" },
        { image: "play", title: "Online lub z botem", description: "Znajdź rywala albo wybierz Graj lokalnie, żeby rozpocząć mecz z botem.", alt: "Grafika z App Store: mecz lokalny z botem i pojedynek online" },
        { image: "daily-challenge", title: "Wyzwij znajomych", description: "Udostępnij wynik pytania dnia, zaproś znajomych z Game Center i sprawdź ranking dnia.", alt: "Grafika z App Store: wynik pytania dnia, przycisk wyzwania i ranking dnia" },
        { image: "takeover", title: "Jedna odpowiedź może zmienić wszystko", description: "Po trzech pomyłkach rywal ma jedną szansę na przejęcie banku rundy.", alt: "Grafika z App Store: komunikat o szansie na przejęcie nad pytaniem o zakupy przed seansem w kinie" },
        { image: "christmas", title: "Święta w grze", description: "W sezonie świątecznym ekran startowy, prowadzący, muzyka i ikona zmieniają się na świąteczne.", alt: "Świąteczny ekran startowy z prowadzącym w czapce Mikołaja" },
        { image: "archive", title: "Archiwum pytań dnia", description: "Przeglądaj kalendarz edycji i swoje wyniki.", alt: "Kalendarz archiwum pytań dnia z wynikami minionych dni" },
        { image: "finale", title: "Finał rozdziału", description: "Sześć pytań, po jednej odpowiedzi i 50 sekund na cały Finał rozdziału.", alt: "Wstęp do Finału rozdziału z zegarem i progami gwiazdek" },
        { image: "ranking", title: "Pnij się w rankingu", description: "Wygrane online przesuwają Twoją rodzinę w górę rankingu, z nazwą i awatarem.", alt: "Ranking pojedynków z awatarami, nazwami rodzin i punktami" },
      ],
      details: [
        ["Gra na telewizorze", "Wyświetl tablicę na telewizorze przez Google Cast albo, na iPhonie, AirPlay i prowadź grę dwóch drużyn z telefonu: telefon jest pilotem i pokazuje wszystkie odpowiedzi. Rundy zaczynacie na zmianę albo w trybie „Kto pierwszy?”. Telefon i telewizor muszą być w tej samej sieci Wi-Fi. Jeden mecz dziennie jest za darmo."],
        ["Pojedynek", "Graj online z inną rodziną, na iPhonie albo Androidzie, pnij się w polskim rankingu i zdobywaj osiągnięcia w Game Center lub Grach Play. Możesz też wybrać Graj lokalnie i zmierzyć się z botem, również bez internetu. Mecz ma do pięciu rund, a remis rozstrzyga dogrywka."],
        ["Pytanie dnia", "Codziennie jedna nowa plansza, wspólna dla graczy danego języka. Masz jedną próbę i trzy życia. Buduj serię, porównuj wynik w Game Center lub Grach Play, sprawdzaj ranking dnia, udostępniaj wynik i ustaw przypomnienie. Na iPhonie z iOS 26 wyzwiesz znajomych z Game Center. Nowe plansze pobierają się przez internet."],
        ["Archiwum pytań dnia", "Kalendarz pokazuje rozpoczęte edycje i Twoje wyniki. W Pełnej grze zagrasz minione dni, które Cię ominęły. Gry z archiwum nie zmieniają serii."],
        ["Solo", "Pięć rozdziałów i 30 wyzwań o domu, zakupach, podróżach i świętowaniu. Każdy rozdział kończy Finał: sześć pytań, po jednej odpowiedzi na każde i 50 sekund na wszystko. Graj we własnym tempie i zdobywaj do trzech gwiazdek za wyzwanie, także bez internetu i profilu rodziny."],
        ["Święta", "Specjalny rozdział „Święta” w Solo: dwa wyzwania za darmo, resztę i finał otwiera Pełna gra. Od 10 grudnia do 6 stycznia prowadzący zakłada czapkę, pada śnieg, a muzyka i ikona są świąteczne."],
        ["Awatar rodziny", "Wybierz ilustrację, emoji albo inicjały. Nazwa i awatar pokazują się w rankingach pojedynków i pytania dnia, gdzie zobaczysz też ostatnie pojedynki każdej rodziny. Niektóre awatary odblokowują osiągnięcia."],
        ["Gra za darmo i Pełna gra", "Cała pięciorozdziałowa kampania jest za darmo: ukończ rozdział i obejrzyj jedną reklamę z nagrodą, żeby otworzyć następny. Jednorazowy zakup Pełnej gry usuwa reklamy, daje podpowiedzi Solo i mecze na telewizorze bez limitu, otwiera rozdział „Święta” i archiwum oraz dodaje awatary i emoji. Jedna podpowiedź Solo dziennie jest darmowa."],
      ],
      gameLanguage: "W ustawieniach wybierzesz polski lub angielski. Tablica ma łącznie 100 punktów; punkty oznaczają wagę odpowiedzi w grze, a nie wynik sondażu. Solo i mecze z botem działają bez internetu. Gra online wymaga sieci i logowania do Game Center na iPhonie albo Gier Play na Androidzie. Gra na telewizorze wymaga urządzenia z Google Cast, a na iPhonie także AirPlay. Reklamy z nagrodą wymagają internetu.",
      footerName: "Familijna Gra",
      linksTitle: "Pomoc i prywatność",
      support: "Pomoc i kontakt",
      privacy: "Polityka prywatności",
    },
    family: {
      title: "Familijna Gra",
      subtitle: "Wsparcie i polityka prywatności aplikacji na iPhone'a oraz aplikacji na Androida „Co Ludzie Powiedzą?”.",
      contactTitle: "Kontakt",
      contactBeforeEmail: "Jeśli masz problem z grą lub pytanie dotyczące danych, napisz na ",
      deleteTitle: "Usuwanie danych",
      deleteIntro: "Jak usunąć swoje dane w grze „Co Ludzie Powiedzą?” z Google Play i Familijna Gra na iPhone'a (Paweł Janeczek). Możesz usunąć cały profil online albo tylko część danych, na przykład historię meczów.",
      deleteStepEmailBefore: "Napisz na ",
      deleteStepEmailAfter: " z tematem „Usuń moje dane”.",
      deleteSteps: [
        "Podaj nazwę rodziny, czy grasz na Androidzie czy na iPhonie, i język gry. Napisz, czy usunąć wszystko, czy tylko część danych.",
        "Możemy poprosić o zrzut ekranu ustawień aplikacji z nazwą rodziny, aby potwierdzić, że profil należy do Ciebie.",
        "Usuwamy dane w ciągu 30 dni i potwierdzamy to e-mailem.",
      ],
      deleteRemoved: "Co usuwamy: profil online (nazwę, awatar i identyfikator rodziny), skrót identyfikatora Play Games albo Game Center, punkty rankingu i liczbę meczów oraz nazwę i awatar rodziny w zapisanych wynikach pojedynków. Na iPhonie usuwamy też rezerwację nazwy i rekord rankingu z publicznej bazy iCloud aplikacji.",
      deleteKept: "Co zostaje: wyniki rozegranych meczów zostają w historii meczów rywali, aby ich ranking był poprawny, ale bez nazwy i awatara Twojej rodziny. Anonimowe statystyki odpowiedzi i oceny pytań nie dają się z Tobą powiązać i zostają. Dane analityczne, o awariach i reklamowe przechowuje Google według własnych zasad i nie są powiązane z nazwą rodziny. Kopie w kopiach zapasowych naszych dostawców znikają, gdy te kopie wygasną.",
      deleteDevice: "Dane na urządzeniu (postęp Solo, ustawienia, nazwa rodziny) usuniesz, odinstalowując aplikację albo czyszcząc jej pamięć. Kontami Google Play Games i Game Center zarządzają Google i Apple w swoich ustawieniach.",
      privacyTitle: "Polityka prywatności",
      updated: "Ostatnia aktualizacja: 31 grudnia 2026 r.",
      appliesTo: "Dotyczy aplikacji na Androida i wersji aplikacji na iPhone'a",
      ownerTitle: "Kto odpowiada za aplikację",
      ownerBeforeEmail:
        "Za aplikację Familijna Gra na iPhone'a i aplikację „Co Ludzie Powiedzą?” na Androida odpowiada Paweł Janeczek. W sprawach prywatności skontaktujesz się ze mną pod adresem ",
      androidTitle: "Aplikacje na iPhone'a i Androida",
      android:
        "Ta polityka obejmuje aplikację na iPhone'a Familijna Gra (wersja angielska: Family Showdown) oraz aplikację na Androida opublikowaną w Google Play jako „Co Ludzie Powiedzą?” (wersja angielska: Family Showdown, pakiet pl.paweljaneczek.familijnagra). Obie aplikacje tworzy ten sam deweloper. Obie mają tę samą grę i te same zasady dotyczące danych, chyba że ta polityka mówi inaczej. Fragmenty o usługach Apple (iCloud i CloudKit, Game Center, App Store, AirPlay, App Tracking Transparency i usługi lokalizacji Apple) dotyczą tylko aplikacji na iPhone'a; na Androidzie zastępują je usługi Google opisane w tej części.",
      androidFeatures:
        "Aplikacja na Androida oferuje tę samą grę co aplikacja na iPhone'a: Solo, pojedynki online i z botem, pytanie dnia, ocenę pytań, grę na telewizorze przez Google Cast i baner „Ktoś szuka rywala”. Części o nich dotyczą obu aplikacji, z różnicami opisanymi w tej części. Pojedynki online na Androidzie działają tak, jak opisuje następny akapit, zamiast fragmentów o Game Center i CloudKit z części „Dane potrzebne do gry”; aplikacja nie korzysta z iCloud. Nazwa i awatar rodziny są zapisywane na urządzeniu z Androidem, a po pierwszej grze online także w Twoim profilu online. Postęp kampanii Solo, wyniki i seria pytania dnia, podpowiedzi, odblokowane awatary, ustawienia i informacja o zakupie Pełnej gry są zapisywane na urządzeniu. Gra na telewizorze działa tak, jak opisuje część „Gra na telewizorze (Google Cast)”; na Androidzie 17 i nowszym aplikacja prosi o uprawnienie „Urządzenia w pobliżu”, żeby znaleźć urządzenia Cast w Twojej sieci Wi-Fi, a zmienisz je w ustawieniach Androida. AirPlay nie jest dostępny na Androidzie.",
      androidDuels:
        "Pojedynki z botem działają wyłącznie na urządzeniu i nic do nas nie wysyłają. Pojedynki online wymagają zalogowania do Play Games. Gdy grasz online, aplikacja prosi Google o jednorazowy kod autoryzacji Play Games i wysyła go do naszej usługi prowadzonej przez Convex, Inc. w Stanach Zjednoczonych. Usługa sprawdza kod w Google, otrzymuje Twój identyfikator gracza Play Games, przechowuje tylko jego jednokierunkowy skrót z kluczem i wydaje krótkotrwały token potwierdzający, kto gra. Aplikacja zapisuje też w tej usłudze Twój profil z nazwą i awatarem rodziny oraz losowym identyfikatorem rodziny, który nie zmienia się po zmianie nazwy. Nazwa może należeć tylko do jednej rodziny, więc nikt inny nie zagra pod Twoją nazwą. Mecze prowadzi nasz serwer gry działający w Niemczech. Aplikacja wysyła do niego token, pulę językową, wpisywane odpowiedzi i inne ruchy w meczu, wersję aplikacji oraz identyfikatory ostatnio granych pytań, aby się nie powtarzały. Serwer sprawdza odpowiedzi i przechowuje mecz tylko w pamięci na czas gry; jego logi nie zawierają tokenów ani wpisanych odpowiedzi. Rywal, który może grać na iPhonie albo na Androidzie, widzi w trakcie meczu nazwę i awatar Twojej rodziny oraz wpisywane przez Ciebie odpowiedzi. Po każdym meczu serwer zapisuje wynik w Convex: nazwy, awatary i identyfikatory obu rodzin, skróty identyfikatorów graczy, platformę (iPhone albo Android), pulę językową, paczkę pytań, czas, wynik i sposób zakończenia meczu. Z tych wyników powstają ranking online (punkty rankingu i liczba meczów) oraz historia meczów każdej rodziny. Inni gracze widzą w rankingu nazwę, awatar i punkty Twojej rodziny oraz ostatnie pojedynki każdej rodziny. Convex i dostawca hostingu serwera gry przetwarzają adres IP urządzenia, aby obsłużyć połączenie.",
      androidPlayGames:
        "Usługi gier Google Play (Play Games Services) służą do logowania, osiągnięć i rankingów pytania dnia. Jeśli korzystasz z profilu Play Games, Google loguje Cię, a aplikacja otrzymuje identyfikator gracza Play Games i nazwę gracza; nazwa jest widoczna w ustawieniach aplikacji. Osiągnięcia są przesyłane do Play Games i przypisane do Twojego profilu Play Games. Aby przypisać postęp osiągnięć do właściwego profilu, aplikacja zapisuje identyfikator gracza na urządzeniu. W pojedynkach online Google potwierdza ten identyfikator naszej usłudze, jak opisuje część o pojedynkach, a my przechowujemy tylko jego skrót. W pytaniu dnia najlepsza seria oraz wynik dnia i tygodnia trafiają do rankingów Play Games zamiast Game Center. Jeśli masz profil online, wynik zawiera krótki klucz utworzony z identyfikatora rodziny, dzięki czemu rankingi pokazują nazwę i awatar rodziny z Twojego profilu online zamiast nazwy gracza. Te wpisy widzą inni gracze. Widok znajomych prosi o zgodę Play Games na dostęp do listy znajomych, z której aplikacja korzysta tylko na urządzeniu. Przypomnienia o pytaniu dnia to lokalne powiadomienia planowane na urządzeniu i niczego do nas nie wysyłają. To, kto widzi Twój profil i osiągnięcia Play Games, zależy od ustawień Play Games. Solo działa bez logowania.",
      androidPurchases:
        "Pełna gra to jednorazowy zakup obsługiwany przez Google w ramach Google Play Billing. Nie otrzymujemy danych karty ani adresu rozliczeniowego. Aplikacja sprawdza w Google Play, czy zakup jest aktywny, potwierdza go w Google Play i zapisuje tę informację na urządzeniu; nie odczytuje daty pierwotnego zakupu. Google Play może też wyświetlić w aplikacji własną prośbę o ocenę; nie wiemy, czy się pojawiła ani co w niej napisano.",
      androidAds:
        "Reklamy nagradzane działają tak, jak opisuje część „Reklamy”, przez Google AdMob na Androida, z tym samym formularzem zgód Google (Ustawienia → Ustawienia prywatności) i tym samym limitem treści do poziomu wymagającego wskazówek rodzicielskich. Zamiast identyfikatora reklamowego Apple Google może używać identyfikatora reklamowego Androida zgodnie z Twoimi wyborami prywatności. Możesz go zresetować lub usunąć w ustawieniach Androida (Prywatność → Reklamy albo na niektórych urządzeniach Google → Reklamy).",
      androidAnalytics:
        "Firebase Analytics i Crashlytics działają tak, jak opisuje część „Analityka i diagnostyka”: Analytics jest początkowo wyłączone, wszystkie rodzaje zgód Google są domyślnie odrzucone, a Analytics włącza się tylko wtedy, gdy pozwala na to sygnał zgody Google. Na Androidzie Firebase Analytics nie zbiera identyfikatora reklamowego ani identyfikatora Android ID; korzysta z identyfikatora instancji aplikacji. Google Analytics może rejestrować zdarzenia zakupów Google Play z identyfikatorem produktu i ceną zamiast zdarzeń App Store. Do Firebase nie wysyłamy wpisywanych odpowiedzi, nazw rodzin, identyfikatorów graczy ani danych karty.",
      androidStats:
        "Statystyki odpowiedzi i oceny pytań trafiają do tej samej usługi Convex na zasadach z części „Statystyki odpowiedzi i ocena pytań”. Nie zawierają identyfikatora Play Games, konta Google, urządzenia ani meczu. Baner „Ktoś szuka rywala” działa tak, jak opisuje część „Powiadomienia „Ktoś szuka rywala””, ale zamiast potwierdzenia tożsamości z Game Center aplikacja wysyła opisany wyżej krótkotrwały token, więc usługa przechowuje tylko skrót identyfikatora gracza Play Games, pulę językową i czas. Podobnie jak aplikacja na iPhone'a, aplikacja na Androida pobiera aktualizacje pytań, pytania dnia i kampanii Solo z naszego serwera treści w Cloudflare; zapytania nie zawierają danych gracza, a Cloudflare przetwarza adres IP połączenia, aby je obsłużyć.",
      androidStorage:
        "Dane aplikacji na Androida usuniesz, odinstalowując aplikację albo czyszcząc jej pamięć w ustawieniach Androida. Jeśli kopia zapasowa Androida jest włączona, system może dołączyć lokalne dane aplikacji (np. nazwę rodziny, awatar, postęp Solo i ustawienia) do kopii zapasowej urządzenia na Twoim koncie Google; zarządzasz nią w ustawieniach kopii zapasowej Androida. Konto Google i dane Play Games są zarządzane przez Google w jego ustawieniach, gdzie możesz też usunąć dane Play Games tej gry. Odinstalowanie aplikacji nie usuwa profilu online, rankingu ani historii meczów; aby je usunąć, napisz do mnie na adres z części „Kto odpowiada za aplikację”. Wyniki rozegranych meczów mogą pozostać w historii meczów Twoich rywali.",
      androidLinksBefore: "Więcej znajdziesz w dokumentach: ",
      androidGoogleLink: "Polityka prywatności Google",
      androidPlayGamesLink: "Ustawienia prywatności profilu Play Games",
      androidPlayGamesUrl: "https://support.google.com/googleplay/answer/3129346?hl=pl",
      androidFirebaseLink: "Prywatność w Firebase",
      androidAdsLink: "Jak Google wykorzystuje dane z aplikacji korzystających z jego usług",
      androidLinksAnd: " i ",
      gameDataTitle: "Dane potrzebne do gry",
      gameDataOne:
        "Nazwa i awatar rodziny są zapisywane lokalnie na urządzeniu. Awatar to ilustracja, emoji albo inicjały na kolorowym tle, wybierane z zamkniętej listy w aplikacji; aplikacja nie korzysta ze zdjęć. Jeśli korzystasz z iCloud, aplikacja zapisuje profil w CloudKit i rezerwuje nazwę w publicznej bazie, aby nie mogła jej wybrać inna rodzina. Rezerwacja zawiera nazwę, awatar i identyfikator rodziny: jednokierunkowy skrót identyfikatora Twojego konta iCloud w tej aplikacji, który nie zmienia się przy zmianie nazwy. Game Center firmy Apple loguje Cię do pojedynków online i służy do osiągnięć oraz rankingów.",
      gameDataTwo:
        "Pojedynki z botem działają wyłącznie na urządzeniu i nic do nas nie wysyłają. Pojedynki online prowadzi nasz serwer gry działający w Niemczech, razem z naszą usługą prowadzoną przez Convex, Inc. w Stanach Zjednoczonych. Gdy grasz online, aplikacja wysyła do Convex potwierdzenie tożsamości Game Center od Apple. Usługa sprawdza je certyfikatami Apple, przechowuje tylko jednokierunkowy skrót z kluczem identyfikatora Game Center i wydaje krótkotrwały token potwierdzający, kto gra. Aplikacja kopiuje nazwę i awatar rodziny do Twojego profilu w Convex. Jeśli korzystasz z iCloud, aplikacja zapisuje też we własnym rekordzie w CloudKit jednokierunkowy skrót łączący profil z kontem, a Convex odczytuje go z CloudKit, aby potwierdzić, że profil należy do Twojego konta iCloud; profil używa wtedy identyfikatora rodziny z iCloud. Bez iCloud profil dostaje losowy identyfikator rodziny. Nazwa może należeć tylko do jednej rodziny. Aplikacja wysyła do serwera gry token, pulę językową, wpisywane odpowiedzi i inne ruchy w meczu, wersję aplikacji oraz identyfikatory ostatnio granych pytań, aby się nie powtarzały. Serwer sprawdza odpowiedzi i przechowuje mecz tylko w pamięci na czas gry; jego logi nie zawierają tokenów ani wpisanych odpowiedzi. Rywal, który może grać na iPhonie albo na Androidzie, widzi w trakcie meczu nazwę i awatar Twojej rodziny oraz wpisywane przez Ciebie odpowiedzi. Convex i dostawca hostingu serwera gry przetwarzają adres IP urządzenia, aby obsłużyć połączenie.",
      gameDataThree:
        "Po każdym meczu online serwer zapisuje wynik w Convex: nazwy, awatary i identyfikatory obu rodzin, skróty identyfikatorów graczy, platformę (iPhone albo Android), pulę językową, paczkę pytań, czas, wynik i sposób zakończenia meczu. Z tych wyników powstają ranking online (punkty rankingu i liczba meczów) oraz historia meczów każdej rodziny. Inni gracze widzą w rankingu nazwę, awatar i punkty Twojej rodziny oraz ostatnie pojedynki każdej rodziny. Aby przenieść ranking z wcześniejszych wersji aplikacji, Convex kopiuje rekordy rankingu z publicznej bazy CloudKit (nazwę i awatar rodziny, punkty i liczbę zaliczonych meczów) i dolicza wcześniejsze punkty do Twojego profilu, gdy zostanie powiązany z kontem iCloud. Historia meczów zapisana w CloudKit przez wcześniejsze wersje zostaje tam, a aplikacja nadal ją pokazuje. Postęp kampanii Solo, podpowiedzi, odblokowane awatary i informacja o zakupie Pełnej gry są zapisywane lokalnie na urządzeniu. Osiągnięcia są przesyłane do Game Center i przypisane do Twojego konta Game Center. Przekazywanie danych do Stanów Zjednoczonych zabezpieczają standardowe klauzule umowne UE w warunkach przetwarzania danych Convex.",
      analyticsTitle: "Analityka i diagnostyka",
      analytics:
        "Korzystamy z Firebase Analytics, aby rozumieć użycie ekranów i działania gry, oraz z Firebase Crashlytics, aby diagnozować awarie i błędy. Zbieranie danych Analytics jest początkowo wyłączone. Aplikacja aktualizuje informacje o zgodzie Google przy uruchomieniu i włącza Analytics tylko wtedy, gdy Google potwierdzi zgodę na zapis danych analitycznych albo stwierdzi, że ten wymóg zgody nie dotyczy użytkownika. Brak sygnału lub brak konfiguracji pozostawia Analytics wyłączone. Tam, gdzie Google wymaga wyboru, ten sam formularz obsługuje reklamy i Analytics; możesz wrócić do niego w pozycji „Ustawienia prywatności” w ustawieniach aplikacji. Odmowa Analytics nie blokuje gry. Diagnostyka Crashlytics pozostaje włączona niezależnie. Usługi te mogą przetwarzać identyfikator instalacji, informacje o urządzeniu, systemie i aplikacji, zdarzenia użycia (w tym zdarzenia reklam i zakupów oraz szacowany przychód z reklam) oraz dane diagnostyczne. Google Analytics wyznacza przybliżoną lokalizację ze skróconego adresu IP; aplikacja nie używa usług lokalizacji Apple. Google Analytics może też rejestrować zdarzenia zakupów App Store z identyfikatorem produktu i ceną. Do Firebase nie wysyłamy wpisywanych odpowiedzi, nazw rodzin, identyfikatorów graczy, danych karty ani identyfikatorów transakcji Apple.",
      googleBeforeLink: "Więcej o przetwarzaniu danych przez Firebase znajdziesz w ",
      googleLink: "dokumentacji Google",
      adsTitle: "Reklamy",
      ads:
        "W Solo jedna podpowiedź dziennie jest darmowa; po dobrowolnym obejrzeniu reklamy nagradzanej możesz otrzymać kolejną podpowiedź, otworzyć następny rozdział albo pominąć przegraną minigrę lub bieg kibiców. Po zakupie Pełnej gry działa to bez reklam. Google AdMob uruchamia się po wybraniu reklamy nagradzanej; usługa zgód Google działa też przy uruchomieniu aplikacji i otwarciu ustawień prywatności. Google może przetwarzać adres IP (do określenia przybliżonej lokalizacji), identyfikatory urządzenia przypisane do aplikacji lub dewelopera, informacje o wyświetlonych reklamach i interakcjach z nimi oraz dane diagnostyczne i wydajnościowe, aby wyświetlać reklamy, mierzyć ich skuteczność i zapobiegać nadużyciom. Aplikacja nie prosi o zgodę App Tracking Transparency i nie uzyskuje autoryzowanego identyfikatora reklamowego (IDFA). Gdy jest to wymagane, formularz Google zbiera wybór przed żądaniem reklamy. Aplikacja żąda reklamy tylko wtedy, gdy SDK Google na to pozwala. Odmowa może nadal pozwalać na ograniczone reklamy i sama nie przyznaje nagrody. Podpowiedź lub inną nagrodę przyznajemy wyłącznie po potwierdzeniu nagrody przez reklamę. Brak reklamy, wcześniejsze zamknięcie lub brak nagrody oznacza brak nagrody. Tam, gdzie opcja jest dostępna, wybór zmienisz przez Ustawienia → Ustawienia prywatności. W stanach USA objętych komunikatem Google dotyczącym przepisów stanowych pozycja Ustawienia prywatności otwiera formularz, w którym możesz zrezygnować ze sprzedaży lub udostępniania swoich danych osobowych na potrzeby reklam. Prosimy Google o limit treści reklam do poziomu wymagającego wskazówek rodzicielskich i stosujemy blokady kategorii; filtry nie gwarantują dopasowania każdej reklamy do każdego odbiorcy. Nie przekazujemy Google AdMob wpisywanych odpowiedzi, nazw rodzin ani identyfikatorów graczy.",
      adsBeforeLink: "Więcej o wykorzystaniu danych przez Google znajdziesz w ",
      adsLink: "zasadach Google",
      purchasesTitle: "Zakupy w aplikacji",
      purchases:
        "Zakup Pełnej gry obsługuje Apple w App Store. Nie otrzymujemy danych karty ani adresu rozliczeniowego. Aplikacja sprawdza w App Store, czy zakup jest aktywny, i zapisuje tę informację na urządzeniu. Aby rozpoznać wcześniejszych kupujących, aplikacja odczytuje na urządzeniu datę pierwotnego zakupu z App Store; ta informacja nie trafia do nas.",
      liveTitle: "Powiadomienia „Ktoś szuka rywala”",
      live:
        "Gdy szukasz przeciwnika online, aplikacja informuje naszą usługę sygnalizacji, prowadzoną przez Convex, Inc. w Stanach Zjednoczonych, że ktoś szuka gry w Twojej puli językowej. Dzięki temu gracze z otwartą aplikacją widzą anonimowy baner „Ktoś szuka rywala” i mogą dołączyć do szukania. Aby zapobiec nadużyciom, aplikacja wysyła potwierdzenie tożsamości Game Center od Apple. Usługa sprawdza je certyfikatami Apple i zapisuje tylko jednokierunkowy skrót identyfikatora Game Center, pulę językową i czas. Inni gracze nie widzą, kto szuka. Wpis jest usuwany, gdy przestajesz szukać, zaczynasz mecz lub wychodzisz z aplikacji, oraz po około 25 sekundach, gdy aplikacja przestanie odpowiadać. Liczniki ograniczające, jak często konto może szukać lub dołączać, są usuwane w ciągu dwóch godzin. Wyświetlanie banera nie wysyła żadnego identyfikatora; jak każda usługa online, Convex przetwarza adres IP połączenia, aby je obsłużyć. Baner możesz wyłączyć w ustawieniach. Przekazywanie danych do Stanów Zjednoczonych zabezpieczają standardowe klauzule umowne UE w warunkach przetwarzania danych Convex.",
      statsTitle: "Statystyki odpowiedzi i ocena pytań",
      stats:
        "Aby poprawiać pytania i listę akceptowanych odpowiedzi, aplikacja wysyła anonimowe, zagregowane statystyki odpowiedzi do naszej usługi prowadzonej przez Convex, Inc. w Stanach Zjednoczonych: dla każdego pytania liczbę podejść i odpowiedzi, odkryte karty oraz treść błędnych odpowiedzi w znormalizowanej postaci (małe litery, bez polskich znaków i interpunkcji). Liczymy tylko strzały z Twojego urządzenia: w Solo, w pytaniu dnia i w pojedynkach z botem; w pojedynkach online strzały obu graczy może przekazywać nasz serwer gry. Statystyki nie zawierają identyfikatora gracza, Game Center, iCloud, urządzenia ani meczu, a usługa przechowuje tylko sumy dla pytania i dla każdej błędnej odpowiedzi wraz z czasem jej ostatniego wystąpienia. Po rundzie pojedynku i na wyniku pytania dnia możesz też ocenić pytanie łapką w górę lub w dół. Ocena jest zapamiętywana na Twoim urządzeniu, więc możesz ją zmienić lub cofnąć, a wysyłana jest tylko jej zmiana: usługa przechowuje wyłącznie łączną liczbę łapek w górę i w dół dla każdego pytania, bez identyfikatora gracza, Game Center, iCloud, urządzenia ani meczu. Odpowiedzi dłuższe niż 60 znaków lub zawierające ciąg co najmniej pięciu cyfr nigdy nie są wysyłane. Jak każda usługa online, Convex przetwarza adres IP połączenia, aby je obsłużyć. Przekazywanie danych do Stanów Zjednoczonych zabezpieczają standardowe klauzule umowne UE w warunkach przetwarzania danych Convex.",
      dailyTitle: "Pytanie dnia",
      daily:
        "Plansze na kolejne dni aplikacja pobiera z naszego serwera treści, tak jak paczki pytań; zapytanie nie zawiera danych gracza. Twoje wyniki, seria i ustawienia przypomnienia zostają na urządzeniu. Jeśli włączysz przypomnienie, aplikacja planuje lokalne powiadomienie na urządzeniu i nic do nas nie wysyła. Gdy jesteś zalogowany w Game Center, najdłuższa seria i tygodniowy wynik pytania dnia trafiają do rankingów Game Center. Jeśli masz nazwę rodziny zarezerwowaną przez iCloud, wynik zawiera też skróconą postać identyfikatora rodziny. Dzięki temu rankingi pokazują nazwę i awatar rodziny zamiast nazwy Game Center; w widoku znajomych widać też nazwę Game Center. Inni gracze widzą te wpisy.",
      tvTitle: "Gra na telewizorze (Google Cast)",
      tv:
        "Gdy wybierzesz grę na telewizorze, aplikacja prosi o dostęp do sieci lokalnej, aby znaleźć urządzenie Google Cast w tej samej sieci Wi-Fi i połączyć się z wybranym telewizorem. Dostęp możesz zmienić w ustawieniach iPhone’a. Telefon przesyła do wybranego telewizora stan planszy, w tym nazwy i awatary drużyn, pytania, odsłonięte odpowiedzi, wyniki oraz przebieg rundy. Aplikacja odbiornika na telewizorze używa tych danych podczas sesji, aby wyświetlać grę.",
      tvAirPlay:
        "Jeśli zamiast tego wybierzesz Apple TV lub inne urządzenie AirPlay, aplikacja rysuje tę samą planszę na iPhonie, a iOS przesyła ją do tego urządzenia przez funkcję AirPlay firmy Apple. Na telewizorze nie jest wtedy pobierana aplikacja odbiornika i nie uczestniczy w tym żaden dostawca poza Apple.",
      tvProviders:
        "Google Cast SDK może przesyłać do Google identyfikator urządzenia oraz dane diagnostyczne, wydajnościowe i informacje o przybliżonej lokalizacji w celu obsługi, pomiaru i poprawy niezawodności Cast. Google deklaruje też możliwość zbierania informacji o korzystaniu z funkcji Cast, kiedy używany jest interfejs SDK. Telewizor pobiera aplikację odbiornika i jej zasoby z infrastruktury Cloudflare oraz bibliotekę Google Cast od Google. Podczas pobierania dostawcy obsługują techniczne dane połączenia, takie jak adres IP urządzenia. Urządzenie obsługujące Cast może mieć własne ustawienia udostępniania danych o użyciu i awariach.",
      tvLinksBefore: "Więcej znajdziesz w dokumentach: ",
      tvGoogleLink: "Polityka prywatności Google",
      tvCastDeviceLink: "Prywatność urządzeń Cast",
      tvCloudflareLink: "Polityka prywatności Cloudflare",
      tvLinksAnd: " i ",
      tvGoogleUrl: "https://policies.google.com/privacy?hl=pl",
      tvCastDeviceUrl: "https://support.google.com/googlecast/answer/6076570?hl=pl",
      tvAnalytics:
        "Zgodnie z ustawieniami opisanymi w części „Analityka i diagnostyka” aplikacja może rejestrować w Firebase zdarzenia połączenia z telewizorem, rozpoczęcia i zakończenia meczu oraz wykorzystania darmowej gry. Jeśli korzystasz z Game Center, aplikacja może synchronizować z nim postęp osiągnięć za mecze na telewizorze.",
      // Policy for app versions 1.8 and 1.9 at /familijna-gra-support/1.8/: the 1.10 text without the Android app.
      policy18: {
        ...familyBefore110Pl,
        updated: "Ostatnia aktualizacja: 7 grudnia 2026 r.",
      },
      // Policy for app versions 1.6 and 1.7 at /familijna-gra-support/1.6/: the 1.8 text without question ratings.
      policy16: {
        ...familyBefore110Pl,
        updated: "Ostatnia aktualizacja: 24 listopada 2026 r.",
        ...familyStats16Pl,
      },
      // Policy for app version 1.5 at /familijna-gra-support/1.5/: the 1.6 text without playing on a TV.
      policy15: {
        ...familyBefore110Pl,
        updated: "Ostatnia aktualizacja: 20 listopada 2026 r.",
        tv: "",
        ...familyStats16Pl,
      },
      // Policy for app version 1.3 at /familijna-gra-support/1.3/.
      policy13: {
        ...familyBefore110Pl,
        updated: "Ostatnia aktualizacja: 12 listopada 2026 r.",
        tv: "",
        ...familyGameData13Pl,
        ...familyStats16Pl,
        daily:
          "Plansze na kolejne dni aplikacja pobiera z naszego serwera treści, tak jak paczki pytań; zapytanie nie zawiera danych gracza. Twoje wyniki, seria i ustawienia przypomnienia zostają na urządzeniu. Jeśli włączysz przypomnienie, aplikacja planuje lokalne powiadomienie na urządzeniu i nic do nas nie wysyła. Gdy jesteś zalogowany w Game Center, najdłuższa seria i tygodniowy wynik pytania dnia trafiają do rankingów Game Center, gdzie inni gracze widzą je z Twoją nazwą Game Center.",
      },
      // Policy for app version 1.2 at /familijna-gra-support/1.2/.
      policy12: {
        ...familyBefore110Pl,
        ...familyGameData13Pl,
        updated: "Ostatnia aktualizacja: 9 listopada 2026 r.",
        stats: "",
        daily: "",
        tv: "",
      },
      // Policy for app versions 1.1 and 1.1.1 at /familijna-gra-support/1.1/.
      policy11: {
        ...familyBefore110Pl,
        ...familyGameData13Pl,
        updated: "Ostatnia aktualizacja: 1 listopada 2026 r.",
        live: "",
        stats: "",
        daily: "",
        tv: "",
      },
      // Policy shown at the unversioned URL linked from App Store version 1.0. Empty sections are hidden.
      policy10: {
        ...familyBefore110Pl,
        ...familyGameData13Pl,
        updated: "Ostatnia aktualizacja: 28 września 2026 r.",
        gameDataThree: "",
        analytics:
          "Korzystamy z Firebase Analytics, aby rozumieć użycie ekranów i działania gry, oraz z Firebase Crashlytics, aby diagnozować awarie i błędy. Usługi te mogą przetwarzać identyfikator instalacji, informacje o urządzeniu, systemie i aplikacji, zdarzenia użycia oraz dane diagnostyczne. Do Firebase nie wysyłamy wpisywanych odpowiedzi, nazw rodzin ani identyfikatorów graczy. Nie używamy identyfikatora reklamowego ani danych do śledzenia między aplikacjami.",
        ads: "",
        purchases: "",
        live: "",
        stats: "",
        daily: "",
        tv: "",
      },
      storageTitle: "Przechowywanie i Twoje wybory",
      storageBeforeEmail:
        "Dane profilu i wyników przechowujemy na potrzeby działania gry i historii meczów. Dane lokalne możesz usunąć, odinstalowując aplikację; dane zapisane w CloudKit oraz profil online, ranking i historia meczów w Convex pozostają po odinstalowaniu. Jeśli chcesz uzyskać informacje o swoich danych, poprawić je lub poprosić o ich usunięcie, napisz na ",
      storageAfterEmail:
        ". Dane kont i usługi Game Center oraz iCloud są zarządzane także przez Apple w ustawieniach Twojego konta.",
      changesTitle: "Zmiany polityki",
      changes:
        "Gdy zmieni się sposób działania aplikacji lub przetwarzania danych, zaktualizujemy tę stronę i datę powyżej.",
    },
  },
} as const
