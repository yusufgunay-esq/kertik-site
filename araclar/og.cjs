// Share cards (1200x630) for both languages: the app's dusk sea, the icon and the promise.
//   NODE_PATH=<dir with playwright> node araclar/og.cjs
const fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const KOK = path.join(__dirname, "..");
const b64 = f => fs.readFileSync(path.join(KOK, f)).toString("base64");
const deniz = b64("assets/img/deniz-safak-1600.webp"), ikon = b64("assets/img/icon-192.png");
const font = b64("assets/fonts/kertik-serif-latin.woff2"), fontExt = b64("assets/fonts/kertik-serif-latin-ext.woff2");
const KART = {
  en: ["An honest<br>focus timer.", "Writes down the time you actually worked.", "Android · closed beta"],
  tr: ["Dürüst bir<br>odak sayacı.", "Gerçekten çalıştığın süreyi yazar.", "Android · kapalı beta"],
};
const html = ([h, alt, not]) => `<!doctype html><html><head><style>
@font-face{font-family:K;src:url(data:font/woff2;base64,${font}) format("woff2");unicode-range:U+0000-00FF,U+0131,U+2000-206F}
@font-face{font-family:K;src:url(data:font/woff2;base64,${fontExt}) format("woff2");unicode-range:U+0100-02BA}
body{margin:0;width:1200px;height:630px;overflow:hidden;font-family:-apple-system,"Segoe UI",Roboto,sans-serif}
.b{position:absolute;inset:0;background:url(data:image/webp;base64,${deniz}) 78% 50%/cover}
.p{position:absolute;inset:0;background:linear-gradient(90deg,rgba(245,238,226,.95) 0,rgba(245,238,226,.84) 40%,rgba(245,238,226,0) 66%)}
.i{position:absolute;left:72px;top:64px;right:520px;color:#1A1F3A}
.m{display:flex;align-items:center;gap:14px;font:500 34px/1 K,serif}
.m img{width:52px;height:52px;border-radius:13px}
h1{font:420 84px/1 K,serif;letter-spacing:-.012em;margin:84px 0 22px}
p{font-size:25px;line-height:1.4;margin:0;color:#3A3B55}
.n{position:absolute;left:72px;bottom:56px;font-size:20px;color:#4B4C66;display:flex;align-items:center;gap:10px}
.n:before{content:"";width:9px;height:9px;border-radius:50%;background:#E8533A}
</style></head><body><div class=b></div><div class=p></div>
<div class=i><div class=m><img src="data:image/png;base64,${ikon}">Kertik</div><h1>${h}</h1><p>${alt}</p></div><div class=n>${not}</div></body></html>`;
(async () => {
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [dil, k] of Object.entries(KART)) {
    await pg.setContent(html(k), { waitUntil: "load" });
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(KOK, "assets/img", `og-${dil}.jpg`), type: "jpeg", quality: 88 });
    console.log("og", dil, fs.statSync(path.join(KOK, "assets/img", `og-${dil}.jpg`)).size >> 10, "KB");
  }
  await br.close();
})();
