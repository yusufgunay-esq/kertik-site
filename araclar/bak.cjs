// Quick visual check while building: serves the folder and shoots desktop and phone frames down the page.
//   NODE_PATH=<dir with playwright> node araclar/bak.cjs [en|tr] [out-dir]
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const KOK = path.join(__dirname, "..");
const dil = process.argv[2] || "en";
const OUT = process.argv[3] || path.join(KOK, ".shots", "bak");
const TIP = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".webp": "image/webp", ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".json": "application/json", ".webmanifest": "application/manifest+json" };
const sv = http.createServer((q, s) => {
  let u = decodeURIComponent(q.url.split("?")[0]);
  if (u.endsWith("/")) u += "index.html";
  const f = path.join(KOK, u);
  if (!f.startsWith(KOK) || !fs.existsSync(f)) { s.statusCode = 404; return s.end(); }
  s.setHeader("content-type", TIP[path.extname(f)] || "application/octet-stream");
  fs.createReadStream(f).pipe(s);
});
(async () => {
  await new Promise(r => sv.listen(0, r));
  const url = `http://localhost:${sv.address().port}/${dil === "tr" ? "tr/" : ""}`;
  fs.mkdirSync(OUT, { recursive: true });
  const br = await chromium.launch();
  for (const [ad, vp, renk] of [["d", { width: 1440, height: 900 }, "light"], ["m", { width: 390, height: 844 }, "light"], ["k", { width: 1440, height: 900 }, "dark"]]) {
    const pg = await br.newPage({ viewport: vp, colorScheme: renk });
    const hatalar = [];
    pg.on("pageerror", e => hatalar.push(String(e)));
    pg.on("console", m => { if (m.type() === "error") hatalar.push(m.text()); });
    pg.on("requestfailed", q => hatalar.push("FAIL " + q.url()));
    pg.on("response", r => { if (r.status() >= 400) hatalar.push(r.status() + " " + r.url()); });
    await pg.goto(url, { waitUntil: "networkidle" });
    if (ad === "d") { await pg.click('[data-cevap="donmedim"]').catch(() => {}); }
    const h = await pg.evaluate(() => document.documentElement.scrollHeight);
    const adim = Math.ceil(h / vp.height);
    const sinir = ad === "k" ? 3 : adim;
    for (let i = 0; i < Math.min(adim, sinir); i++) {
      await pg.evaluate(y => { scrollTo(0, y); document.querySelectorAll(".r").forEach(x => x.classList.add("g")); }, i * vp.height * 0.92);
      await pg.waitForTimeout(450);
      await pg.screenshot({ path: path.join(OUT, `${dil}-${ad}-${String(i).padStart(2, "0")}.png`) });
    }
    const tasma = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    console.log(ad, "yükseklik", h, "kare", adim, "yatay taşma", tasma, hatalar.length ? "HATA " + hatalar.join(" | ") : "hata yok");
    await pg.close();
  }
  await br.close(); sv.close();
})();
