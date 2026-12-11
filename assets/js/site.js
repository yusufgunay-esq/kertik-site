// Kertik site: one clock for the sky, the ruler and the header; the honest-record demo.
(() => {
  const d = document, kok = d.documentElement;
  kok.classList.add("js");
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Reveal on entry. Content is already visible without JS.
  const r = d.querySelectorAll(".r");
  if ("IntersectionObserver" in window && !azHareket) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("g"); io.unobserve(e.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    r.forEach(x => io.observe(x));
  } else r.forEach(x => x.classList.add("g"));

  // The page is one study day. Anchors carry the hour; the sky and the ruler follow the reader.
  const katman = [...d.querySelectorAll(".gok picture")];
  const capa = [...d.querySelectorAll("[data-vakit]")];
  const saatEl = d.querySelector(".cetvel__saat");
  const cizEl = d.querySelector(".cetvel__ciz");
  const ust = d.querySelector(".ust");
  const CENTIK = 25;
  if (cizEl) for (let i = 0; i < CENTIK; i++) cizEl.appendChild(d.createElement("i"));
  const centik = cizEl ? [...cizEl.children] : [];

  let konum = [];
  const olc = () => {
    konum = capa.map(a => {
      const b = a.getBoundingClientRect();
      return { y: b.top + scrollY + b.height / 2, sahne: +a.dataset.vakit, dk: +a.dataset.dk };
    }).sort((a, b) => a.y - b.y);
  };

  const iki = n => String(n).padStart(2, "0");
  let son = -1, bekliyor = false;
  const ciz = () => {
    bekliyor = false;
    const y = scrollY + innerHeight / 2;
    if (ust) ust.classList.toggle("dolu", scrollY > 40);
    if (!konum.length) return;
    let s = konum[0].sahne, dk = konum[0].dk;
    if (y >= konum[konum.length - 1].y) { s = konum[konum.length - 1].sahne; dk = konum[konum.length - 1].dk; }
    else for (let i = 0; i < konum.length - 1; i++) {
      const a = konum[i], b = konum[i + 1];
      if (y >= a.y && y < b.y) {
        const t = (y - a.y) / (b.y - a.y);
        const yumu = t * t * (3 - 2 * t);
        s = a.sahne + (b.sahne - a.sahne) * yumu;
        dk = a.dk + (b.dk - a.dk) * t;
        break;
      }
    }
    if (Math.abs(s - son) > 0.002) {
      son = s;
      const taban = Math.floor(s), oran = s - taban;
      katman.forEach((k, i) => { k.style.opacity = i <= taban ? 1 : i === taban + 1 ? oran.toFixed(3) : 0; });
    }
    if (saatEl) {
      const m = Math.round(dk / 10) * 10;
      saatEl.textContent = iki(Math.floor(m / 60) % 24) + ":" + iki(m % 60);
      const ilerleme = Math.min(1, Math.max(0, scrollY / (kok.scrollHeight - innerHeight || 1)));
      const dolu = Math.round(ilerleme * (CENTIK - 1));
      centik.forEach((c, i) => { c.className = i < dolu ? "d" : i === dolu ? "s" : ""; });
    }
  };
  const iste = () => { if (!bekliyor) { bekliyor = true; requestAnimationFrame(ciz); } };
  addEventListener("scroll", iste, { passive: true });
  addEventListener("resize", () => { olc(); iste(); });
  addEventListener("load", () => { olc(); iste(); });
  olc(); ciz();

  // Honest record demo: one session, one long break, three honest answers.
  const demo = d.querySelector("[data-demo]");
  if (!demo) return;
  const metin = JSON.parse(demo.dataset.demo);
  const sure = dk => (dk >= 60 ? Math.floor(dk / 60) + metin.sa + " " : "") + iki(dk % 60) + metin.dk;
  const satir = ad => demo.querySelector(`[data-satir="${ad}"]`);
  const durum = demo.querySelector(".defter__durum");
  const TOPLAM = 112;
  const yaz = (is, mola, yok, not) => {
    [["is", is], ["mola", mola], ["yok", yok]].forEach(([ad, v]) => {
      const s = satir(ad);
      s.querySelector(".cubuk i").style.setProperty("--o", (v / TOPLAM).toFixed(3));
      s.querySelector(".defter__sayi").textContent = v ? sure(v) : "0" + metin.dk;
    });
    durum.textContent = not;
  };
  const SONUC = {
    dogru: [71, 41, 0],
    erken: [97, 15, 0],
    donmedim: [71, 0, 41],
  };
  demo.querySelectorAll(".secenek").forEach(b => b.addEventListener("click", () => {
    demo.querySelectorAll(".secenek").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
    const [is, mola, yok] = SONUC[b.dataset.cevap];
    yaz(is, mola, yok, metin.not[b.dataset.cevap]);
  }));
  yaz(0, 0, 0, metin.not.bekle);
})();
