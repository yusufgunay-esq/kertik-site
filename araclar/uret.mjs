// Builds index.html (English) and tr/index.html (Turkish) from one template, so the two never drift.
//   node araclar/uret.mjs
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const KOK = join(dirname(fileURLToPath(import.meta.url)), "..");
const URL = "https://yusufgunay-esq.github.io/kertik-site/";
const STUDYO = "https://yusufgunay-esq.github.io/";
const KATMAN = [
  ["#8298A2", ["sardalya", "kefal", "izmarit", "uskumru", "istavrit", "isparoz", "kupez", "mirmir", "melanur", "salpa", "gunbaligi"], 8],
  ["#2E96B4", ["cipura", "levrek", "barbun", "zargana", "sinarit", "kirlangic", "karagoz", "eskina", "iskarmoz"], 5],
  ["#D96034", ["palamut", "lufer", "mercan", "iskorpit", "fener", "orfoz", "muren", "dulger"], 2],
  ["#DF9E28", ["kilic", "aybaligi", "vatoz", "akya", "lahos", "orkinos"], 0],
];
const DEPO = "https://github.com/yusufgunay-esq/kertik-site";
const BUGUN = new Date().toISOString().slice(0, 10);

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const METIN = {
  en: {
    lang: "en", yol: "", kok: "", url: URL, digerUrl: URL + "tr/", digerDil: "tr", digerAd: "Türkçe",
    baslik: "Kertik: an honest focus timer for Android",
    aciklama: "Kertik is a focus timer that writes down the time you actually worked. As you study, a boat sails out and fish come to the line. Android, no account.",
    ogAlt: "A sailing boat heading out at dawn on a painted sea, beside the words: an honest focus timer.",
    atla: "Skip to content",
    gez: [["#kayit", "Honest record"], ["#sefer", "The voyage"], ["#av", "Catch book"], ["#sss", "Questions"]],
    beta: "Closed beta on Google Play",
    ustNot: "Focus timer · Android",
    h1: "An honest<br>focus timer.",
    giris: "Kertik writes down the time you actually worked, not the time you hoped you did. While you work, a boat leaves the jetty, and something comes to the line.",
    girisDugme: "See how it keeps score",
    telefonAlt: "The Kertik timer screen: 00:00 over a sailing boat moored at a wooden jetty at dawn.",
    kayitH: "Your break ran 41 minutes.<br>Was it?",
    kayitP: "Most timers keep counting while you are away and write all of it down as work. Kertik notices a long break and asks once, when you come back. Your answer goes in the record, nothing else does.",
    soruBas: "your break lasted 41 min", soruAlt: "right?",
    secenek: [["dogru", "right, I took a 41 min break"], ["erken", "I came back earlier"], ["donmedim", "I didn't come back, end the session at the start of the break"]],
    defterSatir: [["is", "work"], ["mola", "break"], ["yok", "not counted as work"]],
    rakip: "A timer that doesn't ask would write: <s>1h 52m</s> of work.",
    demo: { sa: "h", dk: "m", not: {
      bekle: "One session, 10:02 to 11:54. Pick an answer.",
      dogru: "Recorded as you said: 1h 11m of work and a 41 minute break.",
      erken: "Kertik asks when you came back. Say 15 minutes in: the rest counts as work.",
      donmedim: "The session closes where the break began. The 41 minutes are kept, but not as work.",
    } },
    uc: [
      ["Asks once, at the end.", "During a session it never interrupts. A long one gets a single question when it ends."],
      ["Done, not done, didn't happen.", "Unfinished work isn't deleted. It stays with its reason: no time, no energy, something came up."],
      ["Every minute is editable.", "Stopwatch or pomodoro. Switch tasks inside a session, fix any record later, minute by minute."],
    ],
    oglen: ["The sky follows your clock.", "Dawn, noon, dusk and night: the sea looks like the hour you are working in."],
    seferH: "Work, and the boat goes out.",
    seferP: "There is nothing to tend and nothing to lose. The voyage is simply what your session looks like from the water.",
    sefer: [
      ["Jetty", "Start a session and the boat slips its rope."],
      ["Open water", "Stay with it and the sails fill. Dolphins, gulls, the odd island."],
      ["Line out", "Near the end the sails come down and a line goes out."],
      ["Catch", "Finish, and whatever bites goes into your catch book."],
    ],
    avH: "A catch book<br>to fill, fish by fish.",
    avP: "Thirty-four Aegean species in four tiers, from common to legendary. The deeper tiers open only as your route across the Aegean grows, so the book can't be finished in a week.",
    avNot: "An example book. The grey ones are still out there.",
    katmanAd: ["Common", "Rare", "Epic", "Legendary"],
    turAd: { sardalya: "Sardine", kefal: "Grey mullet", izmarit: "Picarel", uskumru: "Mackerel", istavrit: "Horse mackerel", isparoz: "Annular bream", kupez: "Bogue", mirmir: "Sand steenbras", cipura: "Gilt-head bream", levrek: "Sea bass", barbun: "Red mullet", zargana: "Garfish", kirlangic: "Tub gurnard", sinarit: "Dentex", karagoz: "Two-banded bream", mercan: "Pandora", palamut: "Bonito", iskorpit: "Scorpionfish", fener: "Anglerfish", lufer: "Bluefish", orfoz: "Grouper", kilic: "Swordfish", aybaligi: "Sunfish", vatoz: "Stingray", akya: "Leerfish", lahos: "Goldblotch grouper", melanur: "Saddled bream", salpa: "Salema", gunbaligi: "Rainbow wrasse", eskina: "Brown meagre", iskarmoz: "Barracuda", muren: "Moray", dulger: "John Dory", orkinos: "Bluefin tuna" },
    avKural: [
      ["Deeper water, rarer fish.", "Rare species start once six fish are in the book, epic ones after 24, legendary ones after 70."],
      ["Every catch is measured.", "Each species keeps your record length. Beat it and the bucket marks it when you open it after the session."],
      ["The hour matters.", "Some fish come at dawn, some at dusk, and some only to those still working at night."],
    ],
    aksam: ["A line goes out at dusk.", "The fish depends on the hour and on how the session went."],
    yokH: "Deliberately missing.",
    yokP: "Nothing here is built to make you feel behind. Kertik is a tool you pick up, not something that pulls at you.",
    yok: ["Streaks", "Badges", "Points", "Nagging", "Ads", "Subscription", "Account"],
    yokEk: "It works offline and asks you to sign up for nothing. Two home screen widgets start, pause and finish a session, and show your last thirty days.",
    fiyatH: "Fourteen days open. Then once.",
    fiyatP: "When Kertik opens to everyone, your first 10 hours of focus are free, with every feature open. If it earns its place, you buy it once. No subscription. Your records and backups stay yours either way, they are never held hostage.",
    sssH: "Questions",
    sss: [
      ["What is Kertik?", "An Android focus timer and task book. It records the time you actually worked, asks about long breaks instead of quietly counting them, and shows each session as a short voyage at sea with a catch at the end."],
      ["How is it different from other focus timers?", "It doesn't flatter you. Time it isn't sure about isn't counted as work, unfinished tasks keep their reason instead of disappearing, and there are no streaks or badges to protect."],
      ["Stopwatch or pomodoro?", "Both. Use the stopwatch for open-ended study, or pomodoro with your own length. You can switch between tasks inside one session and the time is split between them."],
      ["Do I need an account or an internet connection?", "No. Kertik works offline and asks for no account. Backing up is optional."],
      ["What will it cost, and when can I get it?", "Kertik is in a closed beta on Google Play right now. At release your first 10 hours of focus are free with everything open, then a single one-time purchase. No subscription and no ads."],
      ["Is there an iPhone version?", "Not yet. Kertik is Android only."],
    ],
    sonH: "Sit down. The boat is waiting.",
    sonP: "Kertik is in closed beta on Google Play.",
    gizlilik: "Privacy", studyo: "Günay Studio", imza: "Made by <b>Günay Studio</b>", kaynak: "Page source",
    ithaf: "For my brother, Ahmet Latif Günay.",
    telif: "© 2026 Yusuf Günay",
  },
  tr: {
    lang: "tr", yol: "tr/", kok: "../", url: URL + "tr/", digerUrl: URL, digerDil: "en", digerAd: "English",
    baslik: "Kertik: Android için dürüst odak sayacı",
    aciklama: "Kertik, gerçekten çalıştığın süreyi yazan bir odak sayacı. Sen çalıştıkça tekne limandan açılır, oltaya balık gelir. Android için, hesap gerekmez.",
    ogAlt: "Boyalı bir denizde şafakta açılan yelkenli ve yanında: dürüst bir odak sayacı.",
    atla: "İçeriğe geç",
    gez: [["#kayit", "Dürüst kayıt"], ["#sefer", "Sefer"], ["#av", "Av defteri"], ["#sss", "Sorular"]],
    beta: "Google Play'de kapalı beta",
    ustNot: "Odak sayacı · Android",
    h1: "Dürüst bir<br>odak sayacı.",
    giris: "Kertik, çalıştığını sandığın süreyi değil, gerçekten çalıştığın süreyi yazar. Sen çalışırken tekne iskeleden ayrılır, oltaya bir şey gelir.",
    girisDugme: "Nasıl saydığını gör",
    telefonAlt: "Kertik sayaç ekranı: şafakta ahşap iskeleye bağlı yelkenlinin üstünde 00:00.",
    kayitH: "Molan 41 dakika sürdü.<br>Doğru mu?",
    kayitP: "Çoğu sayaç sen yokken saymaya devam eder ve hepsini çalışma diye yazar. Kertik uzun molayı fark eder ve döndüğünde bir kez sorar. Kayda yalnız senin cevabın girer.",
    soruBas: "molan 41dk sürdü", soruAlt: "doğru mu?",
    secenek: [["dogru", "doğru, 41dk mola verdim"], ["erken", "daha erken döndüm"], ["donmedim", "dönmedim, seansı mola başında bitir"]],
    defterSatir: [["is", "çalışma"], ["mola", "mola"], ["yok", "çalışmaya sayılmayan"]],
    rakip: "Sormayan bir sayaç şunu yazardı: <s>1sa 52dk</s> çalışma.",
    demo: { sa: "sa", dk: "dk", not: {
      bekle: "Tek seans, 10:02 ile 11:54 arası. Bir cevap seç.",
      dogru: "Dediğin gibi yazıldı: 1sa 11dk çalışma, 41 dakika mola.",
      erken: "Kertik ne zaman döndüğünü sorar. 15. dakikada dersen gerisi çalışma sayılır.",
      donmedim: "Seans molanın başladığı yerde kapanır. 41 dakika kayıtta kalır ama çalışma sayılmaz.",
    } },
    uc: [
      ["Bir kez, sonunda sorar.", "Seans sürerken hiç araya girmez. Uzun bir seans bittiğinde tek bir soru gelir."],
      ["Oldu, olmadı, yapılmadı.", "Bitmeyen iş silinmez. Nedeniyle birlikte kayıtta kalır: zaman yetmedi, enerjim yoktu, başka şey çıktı."],
      ["Her dakika düzeltilebilir.", "Kronometre ya da pomodoro. Seansın içinde işten işe geç, kaydı sonradan dakika dakika düzelt."],
    ],
    oglen: ["Gök senin saatine bakar.", "Şafak, öğle, akşam ve gece: deniz, çalıştığın saatin rengine bürünür."],
    seferH: "Sen çalış, tekne açılsın.",
    seferP: "Beslenecek, kaybedilecek bir şey yok. Sefer, seansının denizden görünüşü.",
    sefer: [
      ["İskele", "Seansı başlat, tekne halatını çözer."],
      ["Açık deniz", "Devam ettikçe yelkenler dolar. Yunuslar, martılar, uzakta bir ada."],
      ["Olta", "Sona doğru yelken sarılır, olta denize atılır."],
      ["Av", "Seansı bitir, oltaya ne geldiyse av defterine girer."],
    ],
    avH: "Balık balık dolan<br>bir av defteri.",
    avP: "Dört katmanda otuz dört Ege türü: yaygından efsaneviye. Derin katmanlar ancak Ege'deki rotan uzadıkça açılır; defter bir haftada bitmez.",
    avNot: "Örnek bir defter. Gri olanlar hâlâ denizde.",
    katmanAd: ["Yaygın", "Nadir", "Destansı", "Efsanevi"],
    turAd: { sardalya: "Gümüş Sardalya", kefal: "Kıyı Kefali", izmarit: "Ege İzmariti", uskumru: "Çizgili Uskumru", istavrit: "Ege İstavriti", isparoz: "Çizgili İsparoz", kupez: "Küpeşte Küpez", mirmir: "Kumsal Mırmırı", cipura: "Altınkaş Çipura", levrek: "Ege Levreği", barbun: "Kızıl Barbun", zargana: "Gümüş Zargana", kirlangic: "Mavi Kırlangıç", sinarit: "Ege Sinariti", karagoz: "Kara Karagöz", mercan: "Derin Su Mercanı", palamut: "Açık Deniz Palamutu", iskorpit: "Kaya İskorpiti", fener: "Derin Fener Balığı", lufer: "Boğaz Lüferi", orfoz: "Kayalık Orfozu", kilic: "Ege Kılıç Balığı", aybaligi: "Gümüş Ay Balığı", vatoz: "Derin Su Vatozu", akya: "Açık Su Akyası", lahos: "Mercan Lahozu", melanur: "Kara Kuyruk Melanur", salpa: "Altın Çizgili Salpa", gunbaligi: "Ebruli Gün Balığı", eskina: "Kambur Eşkina", iskarmoz: "Sivri İskarmoz", muren: "Benekli Müren", dulger: "Mühürlü Dülger", orkinos: "Mavi Yüzgeçli Orkinos" },
    avKural: [
      ["Derin su, nadir balık.", "Nadir türler defterde altı balık olunca başlar; destansılar 24'ten, efsaneviler 70'ten sonra."],
      ["Her av ölçülür.", "Her tür senin rekor boyunu tutar. Geçersen seans sonunda kovayı açınca işaretlenir."],
      ["Saat önemli.", "Kimi balık şafakta gelir, kimi akşamüstü; kimi yalnız gece hâlâ çalışana."],
    ],
    aksam: ["Akşamüstü olta atılır.", "Gelen balık, saate ve seansın nasıl geçtiğine bağlı."],
    yokH: "Bilerek yok.",
    yokP: "Burada hiçbir şey seni geride hissettirmek için yapılmadı. Kertik eline aldığın bir alet; seni kendine çeken bir şey değil.",
    yok: ["Seri", "Rozet", "Puan", "Dürtme bildirimi", "Reklam", "Abonelik", "Hesap"],
    yokEk: "Çevrimdışı çalışır, hiçbir yere üye olmanı istemez. İki ana ekran widget'ı seansı başlatır, mola verdirir, bitirir ve son otuz gününü gösterir.",
    fiyatH: "On dört gün açık. Sonra bir kez.",
    fiyatP: "Kertik herkese açıldığında ilk 10 saatlik çalışman bütün özelliklerle ücretsiz. Telefonunda yer hak ederse bir kez satın alırsın. Abonelik yok. Kayıtların ve yedeklerin her durumda senin; asla rehin alınmaz.",
    sssH: "Sorular",
    sss: [
      ["Kertik nedir?", "Android için bir odak sayacı ve görev defteri. Gerçekten çalıştığın süreyi kaydeder, uzun molaları sessizce saymak yerine sorar ve her seansı sonunda bir av olan kısa bir deniz seferi olarak gösterir."],
      ["Öteki odak uygulamalarından farkı ne?", "Seni iyi göstermeye çalışmaz. Emin olmadığı süreyi çalışmaya saymaz, bitmeyen iş kaybolmaz nedeniyle kalır, korunacak seri ya da rozet yoktur."],
      ["Kronometre mi, pomodoro mu?", "İkisi de. Ucu açık çalışmalar için kronometre, ya da kendi süreni seçtiğin pomodoro. Bir seansın içinde işten işe geçebilirsin; süre işler arasında bölünür."],
      ["Hesap ya da internet gerekiyor mu?", "Hayır. Kertik çevrimdışı çalışır ve hesap istemez. Yedekleme isteğe bağlıdır."],
      ["Ne kadar, ne zaman?", "Kertik şu anda Google Play'de kapalı betada. Yayına çıktığında ilk 10 saatlik çalışman ücretsiz ve her şey açık, sonra tek seferlik bir satın alma. Abonelik ve reklam yok."],
      ["iPhone sürümü var mı?", "Henüz yok. Kertik yalnız Android'de."],
    ],
    sonH: "Otur. Tekne seni bekliyor.",
    sonP: "Kertik, Google Play'de kapalı betada.",
    gizlilik: "Gizlilik", studyo: "Günay Studio", imza: "<b>Günay Studio</b> yapımı", kaynak: "Sayfa kaynağı",
    ithaf: "Kardeşim Ahmet Latif Günay'a.",
    telif: "© 2026 Yusuf Günay",
  },
};

function jsonLd(t) {
  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebSite", "@id": URL + "#website", url: URL, name: "Kertik", inLanguage: ["en", "tr"] },
      {
        "@type": "SoftwareApplication",
        name: "Kertik",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: "Android",
        url: t.url,
        image: URL + "assets/img/icon-512.png",
        description: t.aciklama,
        inLanguage: t.lang,
        sameAs: [DEPO],
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          availability: "https://schema.org/PreOrder",
          description: t.lang === "en"
            ? "Free during the closed beta on Google Play. At release: the first 10 hours of focus free with every feature, then a single one-time purchase. No subscription, no ads."
            : "Google Play kapalı betası boyunca ücretsiz. Yayında: ilk 10 saatlik çalışma ücretsiz ve her şey açık, sonra tek seferlik satın alma. Abonelik ve reklam yok.",
        },
        author: { "@type": "Person", name: "Yusuf Günay", url: "https://github.com/yusufgunay-esq" },
        publisher: { "@type": "Organization", name: "Günay Studio", url: STUDYO },
        featureList: t.lang === "en"
          ? ["Stopwatch and pomodoro", "Asks about long breaks instead of counting them as work", "Tasks with a third state: didn't happen, kept with its reason", "Every record editable minute by minute", "Each session shown as a voyage at sea with a catch book", "Home screen widgets", "Works offline, no account"]
          : ["Kronometre ve pomodoro", "Uzun molayı çalışma saymak yerine sorar", "Görevlerde üçüncü durum: olmadı, nedeniyle kayıtta", "Her kayıt dakika dakika düzeltilebilir", "Her seans av defteri olan bir deniz seferi", "Ana ekran widget'ları", "Çevrimdışı çalışır, hesap gerekmez"],
      },
      {
        "@type": "FAQPage",
        inLanguage: t.lang,
        mainEntity: t.sss.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      },
    ],
  }, null, 2);
}

const resim = (k, v, alt, oncelik) => `<picture>
      <source media="(max-aspect-ratio: 4/5)" srcset="${k}assets/img/deniz-${v}-dik.webp">
      <img src="${k}assets/img/deniz-${v}-1600.webp" srcset="${k}assets/img/deniz-${v}-960.webp 960w, ${k}assets/img/deniz-${v}-1600.webp 1600w" sizes="100vw" width="1600" height="900" alt="${alt}" ${oncelik ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>
    </picture>`;

function sayfa(t) {
  const k = t.kok;
  return `<!DOCTYPE html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.baslik)}</title>
<meta name="description" content="${esc(t.aciklama)}">
<meta name="google-site-verification" content="google59dbc243f88f3da4">
<meta name="theme-color" content="#F5EEE2" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#12142A" media="(prefers-color-scheme: dark)">
<link rel="canonical" href="${t.url}">
<link rel="alternate" hreflang="en" href="${URL}">
<link rel="alternate" hreflang="tr" href="${URL}tr/">
<link rel="alternate" hreflang="x-default" href="${URL}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Kertik">
<meta property="og:locale" content="${t.lang === "en" ? "en_US" : "tr_TR"}">
<meta property="og:title" content="${esc(t.baslik)}">
<meta property="og:description" content="${esc(t.aciklama)}">
<meta property="og:url" content="${t.url}">
<meta property="og:image" content="${URL}assets/img/og-${t.lang}.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.baslik)}">
<meta name="twitter:description" content="${esc(t.aciklama)}">
<meta name="twitter:image" content="${URL}assets/img/og-${t.lang}.jpg">
<link rel="icon" href="${k}assets/img/favicon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="${k}assets/img/apple-touch-icon.png">
<link rel="manifest" href="${k}site.webmanifest">
<link rel="preload" href="${k}assets/fonts/kertik-serif-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" as="image" href="${k}assets/img/deniz-safak-1600.webp" media="(min-aspect-ratio: 4/5)">
<link rel="preload" as="image" href="${k}assets/img/deniz-safak-dik.webp" media="(max-aspect-ratio: 4/5)">
<link rel="stylesheet" href="${k}assets/css/site.css">
<script type="application/ld+json">
${jsonLd(t)}
</script>
</head>
<body>
<a class="atla" href="#ana">${t.atla}</a>

<div class="gok" aria-hidden="true">
  ${resim(k, "safak", "", true)}
  ${resim(k, "gun", "", false)}
  ${resim(k, "aksam", "", false)}
  ${resim(k, "gece", "", false)}
</div>

<div class="cetvel" aria-hidden="true"><span class="cetvel__saat">05:40</span><div class="cetvel__ciz"></div></div>

<header class="ust">
  <div class="ust__ic">
    <a class="marka" href="./" aria-label="Kertik">
      <img src="${k}assets/img/icon-192.png" width="34" height="34" alt="">
      <span>Kertik</span>
    </a>
    <nav class="gez" aria-label="${t.lang === "en" ? "Sections" : "Bölümler"}">
      ${t.gez.map(([h, a]) => `<a href="${h}">${a}</a>`).join("\n      ")}
    </nav>
    <div class="ust__son">
      <a class="dil" href="${t.lang === "en" ? "tr/" : "../"}" hreflang="${t.digerDil}" lang="${t.digerDil}">${t.digerAd}</a>
    </div>
  </div>
</header>

<main id="ana">
  <section class="giris" data-vakit="0" data-dk="340">
    <div class="giris__ic">
      <div>
        <p class="ust-not">${t.ustNot}</p>
        <h1>${t.h1}</h1>
        <p class="giris__yazi">${t.giris}</p>
        <div class="sira">
          <a class="dugme dugme--ana" href="#kayit">${t.girisDugme}</a>
          <span class="durum">${t.beta}</span>
        </div>
      </div>
    </div>
  </section>

  <section class="kagit" id="kayit" data-vakit="0.55" data-dk="530">
    <div class="ic">
      <div class="bas r">
        <h2>${t.kayitH}</h2>
        <p>${t.kayitP}</p>
      </div>
      <div class="kayit r" data-demo='${esc(JSON.stringify(t.demo))}'>
        <div class="soru" role="group" aria-labelledby="soru-bas">
          <p class="soru__bas" id="soru-bas">${t.soruBas}</p>
          <p class="soru__alt">${t.soruAlt}</p>
          ${t.secenek.map(([c, m]) => `<button class="secenek" type="button" data-cevap="${c}" aria-pressed="false">${m}</button>`).join("\n          ")}
        </div>
        <div class="defter">
          <p class="defter__durum" aria-live="polite">${t.demo.not.bekle}</p>
          ${t.defterSatir.map(([ad, m]) => `<div class="defter__satir" data-satir="${ad}"><span class="defter__ad">${m}</span><span class="cubuk cubuk--${ad}"><i></i></span><span class="defter__sayi">0${t.demo.dk}</span></div>`).join("\n          ")}
          <p class="defter__rakip">${t.rakip}</p>
        </div>
      </div>
      <div class="uc">
        ${t.uc.map(([h, p]) => `<div class="r"><h3>${h}</h3><p>${p}</p></div>`).join("\n        ")}
      </div>
    </div>
  </section>

  <div class="pencere" data-vakit="1" data-dk="730">
    <p class="pencere__not r"><strong>${t.oglen[0]}</strong><span>${t.oglen[1]}</span></p>
  </div>

  <section class="kagit" id="sefer" data-vakit="1.35" data-dk="900">
    <div class="ic sefer-ic">
      <div>
        <div class="bas r">
          <h2>${t.seferH}</h2>
          <p>${t.seferP}</p>
        </div>
        <ol class="sefer r">
          ${t.sefer.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join("\n          ")}
        </ol>
      </div>
      <figure class="telefon r">
        <img src="${k}assets/img/uygulama-${t.lang}.webp" width="600" height="1298" alt="${esc(t.telefonAlt)}" loading="lazy" decoding="async">
      </figure>
    </div>
  </section>

  <section class="kagit" id="av" data-vakit="1.7" data-dk="1030">
    <div class="ic">
      <div class="bas r">
        <h2>${t.avH}</h2>
        <p>${t.avP}</p>
        <p class="balik-sayi">${t.avNot}</p>
      </div>
      <div class="defter">
        ${KATMAN.map(([renk, turler, tutulan], i) => `<div class="katman r" style="--k:${renk}">
          <p class="katman__bas"><b>${t.katmanAd[i]}</b><span>${tutulan}/${turler.length}</span></p>
          <ul class="turler">
            ${turler.map((kd, j) => j < tutulan
              ? `<li class="tur"><img src="${k}assets/img/tur-${kd}.webp" width="256" height="101" alt="" loading="lazy" decoding="async"><span>${t.turAd[kd]}</span></li>`
              : `<li class="tur gizli"><img src="${k}assets/img/tur-${kd}.webp" width="256" height="101" alt="" loading="lazy" decoding="async"><span>?</span></li>`).join("\n            ")}
          </ul>
        </div>`).join("\n        ")}
      </div>
      <ul class="av-kural">
        ${t.avKural.map(([b, p]) => `<li class="r"><b>${b}</b><span>${p}</span></li>`).join("\n        ")}
      </ul>
    </div>
  </section>

  <div class="pencere" data-vakit="2" data-dk="1160">
    <p class="pencere__not r"><strong>${t.aksam[0]}</strong><span>${t.aksam[1]}</span></p>
  </div>

  <section class="kagit" id="yok" data-vakit="2.35" data-dk="1270">
    <div class="ic ikili">
      <div class="r">
        <h2>${t.yokH}</h2>
        <p>${t.yokP}</p>
        <ul class="yok">
          ${t.yok.map(x => `<li>${x}</li>`).join("\n          ")}
        </ul>
        <p>${t.yokEk}</p>
      </div>
      <div class="fiyat r">
        <div class="kertikler" aria-hidden="true">${"<i></i>".repeat(15)}</div>
        <h3>${t.fiyatH}</h3>
        <p>${t.fiyatP}</p>
      </div>
    </div>
  </section>

  <section class="kagit" id="sss" data-vakit="2.6" data-dk="1310">
    <div class="ic">
      <h2 class="r">${t.sssH}</h2>
      <div class="sss">
        ${t.sss.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join("\n        ")}
      </div>
    </div>
  </section>
</main>

<footer class="son" data-vakit="3" data-dk="1360">
  <div class="son__ic">
    <h2 class="r">${t.sonH}</h2>
    <p class="durum">${t.sonP}</p>
    <div class="son__alt">
      <div>
        <a class="imza" href="${STUDYO}"><img src="${k}assets/img/gunay-studio.svg" width="28" height="28" alt=""><span>${t.imza}</span></a>
        <p class="ithaf">${t.ithaf}</p>
      </div>
      <nav aria-label="${t.lang === "en" ? "Footer" : "Alt bilgi"}">
        <a href="${k}privacy/">${t.gizlilik}</a>
        <a href="${t.lang === "en" ? "tr/" : "../"}" hreflang="${t.digerDil}" lang="${t.digerDil}">${t.digerAd}</a>
        <a href="https://yusufgunay-esq.github.io/sumru-site/${t.lang === "en" ? "" : "tr/"}">${t.lang === "en" ? "Our Windows browser" : "Windows tarayıcımız"}</a>
        <a href="${DEPO}">${t.kaynak}</a>
        <span>${t.telif}</span>
      </nav>
    </div>
  </div>
</footer>

<script src="${k}assets/js/site.js" defer></script>
</body>
</html>
`;
}

for (const t of Object.values(METIN)) {
  const yol = join(KOK, t.yol, "index.html");
  mkdirSync(dirname(yol), { recursive: true });
  writeFileSync(yol, sayfa(t));
  console.log("yazıldı", t.yol + "index.html", "başlık", t.baslik.length, "açıklama", t.aciklama.length);
}

writeFileSync(join(KOK, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[["", "1.0"], ["tr/", "0.9"]].map(([y, p]) => `  <url>
    <loc>${URL}${y}</loc>
    <lastmod>${BUGUN}</lastmod>
    <priority>${p}</priority>
    <xhtml:link rel="alternate" hreflang="en" href="${URL}"/>
    <xhtml:link rel="alternate" hreflang="tr" href="${URL}tr/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${URL}"/>
  </url>`).join("\n")}
  <url>
    <loc>${URL}privacy/</loc>
    <lastmod>${BUGUN}</lastmod>
    <priority>0.3</priority>
  </url>
</urlset>
`);
console.log("yazıldı sitemap.xml");
