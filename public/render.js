// Загварын рендер — A3 хэвтээ (420 × 297 мм), хоёр A4 нүүр
// Хоосон талбарт саарал жишээ текст (ghost) гарна; хэвлэхэд нуугдана.

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const nl = (s) => esc(s).replace(/\n/g, "<br>");
const or = (val, sample) => (val && String(val).trim() ? nl(val) : `<span class="ghost">${nl(sample)}</span>`);

const MONTHS_EN = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"];
const pad = (n) => String(n).padStart(2, "0");
function parseDate(d) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || "");
  return m ? { y: +m[1], m: +m[2], d: +m[3] } : null;
}
export const dateEn = (d) => { const p = parseDate(d); return p ? `${MONTHS_EN[p.m - 1]} ${p.d}, ${p.y}` : ""; };
export const dateMn = (d) => { const p = parseDate(d); return p ? `${p.y} оны ${pad(p.m)} дугаар сарын ${pad(p.d)}` : ""; };

export const SIGNS = [
  { key: "capricorn", en: "Capricorn", mn: "Матар", g: "♑", from: [12, 22], tag: "Climbs every mountain, one step at a time", kw: "determined, wise, disciplined" },
  { key: "aquarius", en: "Aquarius", mn: "Хумх", g: "♒", from: [1, 20], tag: "Unafraid of thinking outside the box", kw: "visionary, unique, progressive" },
  { key: "pisces", en: "Pisces", mn: "Загас", g: "♓", from: [2, 19], tag: "Dreams in colour and feels in depth", kw: "creative, gentle, empathetic" },
  { key: "aries", en: "Aries", mn: "Хонь", g: "♈", from: [3, 21], tag: "Bold, fearless and full of fire", kw: "brave, energetic, ambitious" },
  { key: "taurus", en: "Taurus", mn: "Үхэр", g: "♉", from: [4, 20], tag: "Grounded, loyal and quietly strong", kw: "reliable, patient, devoted" },
  { key: "gemini", en: "Gemini", mn: "Ихэр", g: "♊", from: [5, 21], tag: "A curious mind and endless conversations", kw: "witty, adaptable, social" },
  { key: "cancer", en: "Cancer", mn: "Мэлхий", g: "♋", from: [6, 21], tag: "A heart that holds everyone close", kw: "caring, intuitive, protective" },
  { key: "leo", en: "Leo", mn: "Арслан", g: "♌", from: [7, 23], tag: "Born to shine and light up the room", kw: "confident, generous, warm" },
  { key: "virgo", en: "Virgo", mn: "Охин", g: "♍", from: [8, 23], tag: "Thoughtful in every little detail", kw: "kind, precise, practical" },
  { key: "libra", en: "Libra", mn: "Жинлүүр", g: "♎", from: [9, 23], tag: "Grace, balance and a lot of charm", kw: "fair, gentle, romantic" },
  { key: "scorpio", en: "Scorpio", mn: "Хилэнц", g: "♏", from: [10, 23], tag: "Deep, magnetic and true to the core", kw: "passionate, loyal, fearless" },
  { key: "sagittarius", en: "Sagittarius", mn: "Нум", g: "♐", from: [11, 22], tag: "Always chasing the next horizon", kw: "optimistic, free, adventurous" },
];
export function signFor(date, override) {
  if (override && override !== "auto") return SIGNS.find((s) => s.key === override) || SIGNS[0];
  const p = parseDate(date);
  if (!p) return SIGNS[1];
  const v = p.m * 100 + p.d;
  let found = SIGNS[0], best = -1; // Матар оныг дамжина
  for (const s of SIGNS) {
    const f = s.from[0] * 100 + s.from[1];
    if (v >= f && f > best) { best = f; found = s; }
  }
  return found;
}

const SAMPLE = {
  name: "Хонгорзул",
  message:
    "Төрсөн өдрийн мэнд хүргэе! Үргэлж инээмсэглэлээрээ бусдын өдрийг гэрэлтүүлдэг чамдаа хамгийн сайн сайхныг хүсье. Мөрөөдөл бүхэн чинь биелж, эргэн тойрон чинь хайраар дүүрэн байх болтугай.",
  answers: [
    "Анх танилцсан өдрөө хоёулаа автобусны буудал дээр нэг цаг инээгээд суусан минь.",
    "Юмыг жижиг сажиггүй, бүх зүрхээрээ хийдэг зан нь.",
    "Ажил амьдрал хоёроо зэрэг авч яваад, хэзээ ч бууж өгдөггүйд нь.",
    "Эрүүл энх, сэтгэл нь үргэлж амар тайван байхыг.",
    "Хамтдаа Европоор аялж, гэрэл зураг дүүрэн дурсамж бүтээх.",
  ],
  letter:
    "Чамтайгаа учирсан тэр өдрөөс хойш миний амьдралын өнгө өөр болсон юм шиг санагддаг. Хамтдаа инээсэн, уйлсан, аялсан бүх л мөч маань надад хамгийн үнэтэй дурсамж болон үлдсэн.\n\nЧи миний хамгийн дотно хүн, хамгийн сайн найз минь. Ямар ч үед хажууд минь байж, намайг өөрийнхөөрөө байхад тусалдагт чинь баярлалаа.\n\nТөрсөн өдрөөр чинь чамд эрүүл энх, аз жаргал, мөрөөдөл бүхэн чинь биелэхийг хүсье. Үргэлж хамтдаа байцгаая. Хайртай шүү ♥",
  party: "Хөөрхөн найздаа хорвоод мэндэлсэн өдрийн мэнд! Амьдрал чинь аз жаргал, зайрмагаар дүүрэн байг ♥",
  missed: "Энэ мөчийг би 5 сар хүлээсэн.\n\nХайр минь, бид эцэст нь уулзаж байна. Яг одоо чиний хажууд ичингүйрээд зогсож байгаа байх даа. Чамайг маш их санасан. Өдөр бүр чамтай уулзаж, чамайг харж, хажууд чинь байхыг хүсдэг байсан.\n\nМиний хамгийн том бэлэг нь чи. Хайртай шүү.",
  sport: "МИНИЙ ТАМИРЧИН\nЧи онооны самбар дээрх тоог хардаг бол би түүний ард байгаа хөдөлмөр, хөлс, хэзээ ч бууж өгдөггүй зоригийг чинь хардаг. Хэн ч харахгүй байхад давтсан бэлтгэл бүр чинь өнөөдрийн ялалт болсон.\n\nЧАМААРАА БАХАРХАЖ БАЙНА\nТалбай дээр гарах бүрт чинь зүрх минь чамтай хамт гүйдэг. Чи зөвхөн гайхалтай тамирчин биш, бүр гайхалтай хүн.\n\nМИНИЙ MVP\nОнооны самбар юу ч гэж харуулсан, чи надад үргэлж хамгийн шилдэг нь. Гэрэлтэж яваарай, од минь!",
  film: "Төрсөн өдрийн мэнд хүргэе, миний гоё найз аа!\nӨнөөдөр чи дэлхий дээр ирсэн өдөр учраас чамд хамгийн сайхан бүхнийг хүсье.\n\nҮргэлж ингэж гэрэлтэж, инээмсэглэж, мөрөөдөл бүртээ хүрээрэй. Чамтай хамт байсан мөч бүр минь хамгийн үнэтэй дурсамж.\n\nЧи бол үнэхээр мундаг, үнэнч найз минь. Насан туршдаа хамтдаа байцгаая!",
  bff: "Хайрт найздаа төрсөн өдрийн баярын мэнд! Чамтай өнгөрүүлсэн мөч бүр хамгийн сайхан дурсамж болдог. Ирэх жилүүдэд чи улам хөгжилтэй, аз жаргалтай байж, мөрөөдөл бүртээ хүрээрэй. Амьдрал чинь хайр, инээд хөөрөөр дүүрэн байх болтугай. Чамд хамгийн сайн сайхныг хүсэж байна.",
  note: "Төрсөн өдрийн мэнд хүргэе, миний хайр.\nЧамтайгаа хамт хөгширч, олон жилийн дараа өнөөдрийнхөө тухай инээмсэглэн дурсаж суухыг хүсэж байна.\nЧамдаа маш их хайртай шүү. Өнөөдөр, маргааш, бас насан туршдаа.",
  captions: ["Анх хамтдаа аялсан өдөр", "Төрсөн өдрийн бялуу", "Гэр бүлээрээ"],
  wishes: ["Миний хайртай", "Эгэл даруу", "Үргэлж инээмсэглэдэг", "Гэр бүлийн гол", "Хамгийн сайн найз"],
};

function photo(p, cls, idx, { gray = false } = {}) {
  const has = p && p.src;
  const x = p?.x ?? 50, y = p?.y ?? 50, z = p?.z ?? 1;
  const img = has
    ? `<img src="${p.src}" alt="" draggable="false" style="object-position:${x}% ${y}%;transform:scale(${z});transform-origin:${x}% ${y}%;${gray ? "filter:grayscale(1) contrast(1.05);" : ""}">`
    : `<span class="ph-empty"><span>Зураг ${idx + 1}</span></span>`;
  return `<div class="ph ${cls || ""}" data-idx="${idx}">${img}</div>`;
}

const heart = (x, y, s, r = 0, o = 1) =>
  `<svg class="heart" viewBox="0 0 32 29" style="left:${x}mm;top:${y}mm;width:${s}mm;transform:rotate(${r}deg);opacity:${o}"><path d="M16 28.6S0 18.7 0 8.6C0 3.6 3.8 0 8.3 0c3.4 0 6.2 2 7.7 4.9C17.5 2 20.3 0 23.7 0 28.2 0 32 3.6 32 8.6c0 10.1-16 20-16 20z"/></svg>`;
const flower = `<svg class="flower" viewBox="0 0 20 20"><g><circle cx="10" cy="5" r="4"/><circle cx="15" cy="9" r="4"/><circle cx="13" cy="15" r="4"/><circle cx="7" cy="15" r="4"/><circle cx="5" cy="9" r="4"/></g><circle class="c" cx="10" cy="10.5" r="3"/></svg>`;

// Хар цагаан сонины гарчгийн хувилбарууд ({n} = хүний нэр)
export const OCCASIONS = {
  birthday: { label: "Төрсөн өдөр (It's … 's BIRTHDAY!)", kick: "It's {n}'s", big: "BIRTHDAY!" },
  mn_birthday: { label: "Төрсөн өдөр (монголоор)", kick: "{n} минь", big: "ТӨРСӨН ӨДРИЙН МЭНД!" },
  anniversary: { label: "Ойн баяр (Happy ANNIVERSARY!)", kick: "Happy", big: "ANNIVERSARY!" },
  love: { label: "Хайр (I love YOU!)", kick: "{n}, I love", big: "YOU!" },
  congrats: { label: "Баяр хүргэе (CONGRATS!)", kick: "Well done, {n}", big: "CONGRATS!" },
  graduation: { label: "Төгсөлт (GRADUATION!)", kick: "{n}'s", big: "GRADUATION!" },
  teacher: { label: "Багшийн баяр", kick: "Хүндэт {n} багшдаа", big: "БАЯРЫН МЭНД!" },
  mom: { label: "Ээжийн баяр", kick: "Хайрт ээждээ", big: "БАЯРЫН МЭНД!" },
  thanks: { label: "Талархал (THANK YOU!)", kick: "Dear {n},", big: "THANK YOU!" },
  custom: { label: "Өөрөө бичих…", kick: "", big: "" },
};
function occTitle(o) {
  const oc = OCCASIONS[o.occ] || OCCASIONS.birthday;
  const name = (o.name || "").trim();
  const fill = (tpl) => esc(tpl).replace("{n}", name ? esc(name) : `<span class="ghost">${esc(SAMPLE.name)}</span>`);
  if (o.occ === "custom") return { kick: or(o.s1, "Хайрт минь"), big: (o.s2 || "").trim() || "ХАЙРТАЙ ШҮҮ!" };
  return { kick: fill(oc.kick), big: oc.big };
}

// ───────────── 1. Хар цагаан сонин ─────────────
function news(o) {
  const ph = o.photos || [];
  const qa = (o.qa || []).filter((x) => x.q && x.q.trim());
  // Мэндчилгээ бичсэн бол эхэнд нь гарна; хариулаагүй асуулт жишээ (ghost) болж хэвлэгдэхгүй
  const hasMsg = !!(o.message && o.message.trim());
  const answered = qa.filter((x) => x.a && x.a.trim());
  const qaItem = (x, i) => x.a && x.a.trim()
    ? `<div class="qa"><p class="q">${nl(x.q)}</p><p class="a">${nl(x.a)}</p></div>`
    : `<div class="qa"><p class="q"><span class="ghost">${nl(x.q)}</span></p><p class="a"><span class="ghost">${nl(SAMPLE.answers[i % SAMPLE.answers.length])}</span></p></div>`;
  const msgHtml = hasMsg ? `<div class="qa"><p class="a">${nl(o.message)}</p></div>` : "";
  const qaHtml = hasMsg || answered.length
    ? msgHtml + (answered.length ? answered.map(qaItem).join("") : "")
    : qa.length ? qa.map(qaItem).join("") : `<div class="qa"><p class="a">${or("", SAMPLE.message)}</p></div>`;
  // Зураг оруулсан ч тайлбаргүй бол жишээ тайлбар гаргахгүй
  const cap = (i) => (ph[i]?.src && !(ph[i]?.caption || "").trim() ? "" : or(ph[i]?.caption, SAMPLE.captions[i - 1]));
  const top = `<div class="n-top"><span>${esc(o.edition || "SPECIAL EDITION")}</span><span>${dateEn(o.date) || "&nbsp;"}</span></div>`;
  return `
  <section class="page n-left">
    ${top}
    <div class="scallop f1" data-fr="f1">${photo(ph[1], "", 1, { gray: true })}</div>
    <p class="n-cap c1" data-tb="c1">${cap(1)}</p>
    <div class="scallop f2" data-fr="f2">${photo(ph[2], "", 2, { gray: true })}</div>
    <p class="n-cap c2" data-tb="c2">${cap(2)}</p>
    <div class="scallop f3" data-fr="f3">${photo(ph[3], "", 3, { gray: true })}</div>
    <p class="n-cap c3" data-tb="c3">${cap(3)}</p>
    <div class="n-bottom"></div>
  </section>
  <section class="page n-right">
    ${top}
    <h1 class="n-mast fitw" data-tb="mast">${esc(o.masthead || "BIRTHDAY TIMES")}</h1>
    <div class="n-rule"></div>
    ${(() => { const t = occTitle(o); return `<p class="n-its fitw" data-tb="its">${t.kick}</p>
    <p class="n-bday fitw${/[^\x00-\x7F]/.test(t.big) ? " cyr" : ""}" data-tb="bday">${esc(t.big)}</p>`; })()}
    <div class="n-body">
      <div class="n-main" data-fr="main">${photo(ph[0], "", 0, { gray: true })}</div>
      <div class="n-qa fit" data-base="10.5" data-tb="qa">${qaHtml}</div>
    </div>
    <div class="n-bottom"></div>
  </section>`;
}

// ───────────── 2. Ягаан polaroid ─────────────
function polaroid(o) {
  const ph = o.photos || [];
  const wishes = (o.wishes || []).filter((w) => w && w.trim());
  const list = (wishes.length ? wishes.map(esc) : SAMPLE.wishes.map((w) => `<span class="ghost">${w}</span>`))
    .map((w) => `<li>${flower}<span>${w}</span></li>`).join("");
  const pc = (i, cls) => `<figure class="pol ${cls}" data-fr="${cls}">${photo(ph[i], "", i)}<figcaption>${ph[i]?.caption ? esc(ph[i].caption) : ""}</figcaption><i class="tape"></i></figure>`;
  return `
  <section class="page p-left">
    <div class="p-top"><span>002</span></div>
    ${pc(1, "p1")}${pc(2, "p2")}${pc(3, "p3")}
    <ul class="p-wish" data-tb="wish">${list}</ul>
    ${heart(14, 128, 11, -15)}${heart(26, 132, 9, 12)}${heart(170, 248, 12, 10)}${heart(155, 270, 9, -8)}${heart(8, 70, 7, -20, .8)}
    <div class="p-bottom"></div>
  </section>
  <section class="page p-right">
    <div class="p-top r"><span>№ ${esc(o.id || "0001")}</span></div>
    <h1 class="p-mast fitw" data-tb="mast">${esc(o.masthead || "BIRTHDAY TIMES")}</h1>
    <div class="p-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    <div class="p-msg fit" data-base="22" data-tb="msg"><p>${or(o.message, SAMPLE.message)}</p></div>
    <figure class="pol pmain" data-fr="pmain">${photo(ph[0], "", 0)}<figcaption>${or(o.name, SAMPLE.name)}</figcaption><i class="tape"></i></figure>
    ${heart(192, 57, 9, 15)}${heart(196, 68, 6.5, -10)}${heart(18, 250, 12, -12)}${heart(176, 228, 9, 18)}${heart(160, 262, 7, 5, .8)}
    <div class="p-bottom"></div>
  </section>`;
}

// ───────────── 3. Фото бүхээг (To / From захидал) ─────────────
const pearl = (ph, i) => `<div class="pearl"><div class="pearl-in">${photo(ph[i], "", i)}</div></div>`;
const film = (ph, i, cls, code) => `<figure class="film ${cls}" data-fr="${cls.replace("-", "")}"><span class="film-code">${code}</span>${photo(ph[i], "", i)}<span class="film-code b">▸ ${i + 43}A</span></figure>`;
function booth(o) {
  const ph = o.photos || [];
  return `
  <section class="page b-left">
    <div class="wavy"></div>
    <div class="b-top"><span>002</span></div>
    <div class="b-strip" data-fr="strip">
      <span class="strip-code">2026 F 8.0 &nbsp;&nbsp; 43 &nbsp;&nbsp; 045/2.8 120 &nbsp;&nbsp; TRA</span>
      <div class="strip-grid">${pearl(ph, 2)}${pearl(ph, 3)}${pearl(ph, 4)}${pearl(ph, 5)}</div>
    </div>
    ${film(ph, 0, "f-a", "RTRA &nbsp; 44 &nbsp;&nbsp; TRA")}
    ${film(ph, 1, "f-b", "TRA &nbsp; 45 &nbsp;&nbsp; RTRA")}
    <div class="b-note" data-tb="note"><p>${or(o.note, SAMPLE.note)}</p><p class="b-heart">♥</p></div>
    <div class="b-bottom"></div>
  </section>
  <section class="page b-right">
    <div class="wavy"></div>
    <div class="b-top r"><span>№ ${esc(o.id || "0247")}</span></div>
    <h1 class="b-mast fitw" data-tb="mast">${esc(o.masthead || "BIRTHDAY TIMES")}</h1>
    <div class="b-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    <div class="b-tofrom" data-tb="tofrom">
      <p><span class="tf-l">TO:</span><span class="tf-v">${or(o.to, "My husband")}</span></p>
      <p><span class="tf-l">FROM:</span><span class="tf-v">${or(o.from, "Your wife")}</span></p>
    </div>
    <div class="b-stamps">${stamp("♥")}${stamp("❦")}</div>
    <div class="b-body fit" data-base="12" data-tb="body"><p>${or(o.message, SAMPLE.letter)}</p></div>
    <div class="b-bottom"></div>
  </section>`;
}

// ───────────── 4. Захидал сонин (Illustrator загвар дээр үндэслэсэн) ─────────────
const stamp = (glyph) => `<span class="stamp"><span class="st-in"><span class="st-g">${glyph}</span><span class="st-t">POSTAGE</span></span></span>`;
function letter(o) {
  const ph = o.photos || [];
  const mast = o.masthead || "BIRTHDAY TIMES";
  const head = o.headline && o.headline.trim() ? nl(o.headline) : `<span class="ghost">Миний бүхэл болсон ${esc(o.name || "чамдаа")}</span>`;
  const strip = [1, 2, 3].map((i) => `<div class="booth-cell">${photo(ph[i], "", i)}</div>`).join("");
  return `
  <section class="page l-left">
    <div class="l-num">002</div>
    <div class="booth" data-fr="strip">${strip}<p class="booth-cap">${esc(dateMn(o.date))}</p></div>
    <figure class="l-print" data-fr="print">${photo(ph[0], "", 0)}</figure>
    <p class="l-cap fit" data-base="11" data-tb="cap"><span>${(ph[1]?.caption || ph[0]?.caption || "").trim() || !(ph[0]?.src || ph[1]?.src) ? or(ph[1]?.caption || ph[0]?.caption, "Хамтдаа өнгөрүүлсэн хамгийн гоё өдрүүд маань") : ""}</span></p>
  </section>
  <section class="page l-right">
    <div class="l-num r">№ ${esc(o.id || "0247")}</div>
    <h1 class="l-mast fitw" data-tb="mast">${esc(mast)}</h1>
    <div class="l-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    <div class="l-headrow">
      <h2 class="l-head" data-tb="head">${head}<br><span class="l-hearts">♥ ♥</span></h2>
      <div class="stamps">${stamp("♥")}${stamp("✉")}</div>
    </div>
    <div class="l-body fit" data-base="14" data-tb="body"><p>${or(o.message, SAMPLE.letter)}</p></div>
    <div class="l-bottom"></div>
  </section>`;
}

// ───────────── 5. Скрапбүүк (BFF) ─────────────
function torn(seed, edge, amp = 2.2, n = 46) {
  // edge: "top" | "bottom" — хуудасны өргөнөөр урагдсан ирмэгийн clip-path
  let r = seed;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const x = (i / n) * 100;
    const y = amp * (0.3 + rnd());
    pts.push(edge === "top" ? `${x}% ${y}mm` : `${x}% calc(100% - ${y}mm)`);
  }
  return edge === "top" ? `polygon(${pts.join(",")},100% 100%,0 100%)` : `polygon(0 0,100% 0,${pts.reverse().join(",")})`;
}
const NEWS_TXT = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. ";
const newsScrap = (cls, cols = 2) => `<div class="sc-news ${cls}" aria-hidden="true">${Array.from({ length: cols }, () => `<p>${NEWS_TXT.repeat(6)}</p>`).join("")}</div>`;
const starOutline = (cls) => `<svg class="${cls}" viewBox="0 0 100 95"><path d="M50 4l13 29 32 3-24 21 7 32-28-17-28 17 7-32L5 36l32-3z"/></svg>`;
const filmStrip = (cls) => `<div class="sc-film ${cls}" aria-hidden="true"><i></i><i></i><i></i><i></i></div>`;
function scrap(o) {
  const ph = o.photos || [];
  return `
  <section class="page sc-left">
    ${newsScrap("n1", 2)}${newsScrap("n2", 2)}${newsScrap("n3", 3)}
    <div class="sc-sticky"></div>
    ${filmStrip("fl1")}${filmStrip("fl2")}
    <div class="sc-vinyl"></div>
    ${starOutline("sc-star o1")}${starOutline("sc-star o2")}
    <svg class="sc-blackstar" viewBox="0 0 100 95"><path d="M50 2l10 30 33-6-23 24 18 30-30-13-12 28-6-31-32 6 22-24L13 18l32 10z"/></svg>
    <div class="sc-envelope"><div class="env-flap"></div></div>
    <div class="sc-card">
      <div class="sc-msg fit" data-base="17" data-tb="msg"><p>${or(o.message, SAMPLE.bff)} <span class="sc-heart">♥</span></p></div>
    </div>
    <div class="sc-top"><span>002</span></div>
  </section>
  <section class="page sc-right">
    <div class="sc-kraft top" style="clip-path:${torn(7, "bottom")}"></div>
    <h1 class="sc-mast fitw" data-tb="mast">${esc(o.masthead || "BIRTHDAY TIMES")}</h1>
    <div class="sc-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    <div class="sc-dots d1"></div><div class="sc-dots d2"></div>
    <figure class="sc-stamp" data-fr="stamp"><div class="sc-stamp-in">${photo(ph[0], "", 0)}</div></figure>
    <div class="sc-xoxo" data-tb="s1"><span>${esc(o.s1 || "XOXO")}</span></div>
    <div class="sc-bff" data-tb="s2"><span data-t="${esc(o.s2 || "BFF")}">${esc(o.s2 || "BFF")}</span></div>
    <span class="sc-x x1">✕</span><span class="sc-x x2">✕</span>
    <div class="sc-kraft bottom" style="clip-path:${torn(19, "top")}"></div>
  </section>`;
}

// ───────────── 6. Кино хальс ─────────────
const kiss = (cls) => `<svg class="kiss ${cls}" viewBox="0 0 120 70" aria-hidden="true"><path d="M4 30c14-10 28-22 40-20 7 1 12 6 16 6s9-5 16-6c12-2 26 10 40 20-14 4-22 26-56 30C26 56 18 34 4 30z"/><path class="ln" d="M10 31c16 2 32 6 50 6s34-4 50-6"/></svg>`;
const cherries = `<svg class="cherry" viewBox="0 0 120 130" aria-hidden="true"><path class="st" d="M62 6c-4 30-22 52-36 74M62 6c6 30 18 50 40 66"/><path class="lf" d="M62 8c16-10 34-6 40 4-16 6-30 4-40-4z"/><circle cx="28" cy="96" r="24"/><circle cx="96" cy="86" r="22"/><circle class="hl" cx="20" cy="88" r="5"/><circle class="hl" cx="89" cy="79" r="4"/></svg>`;
const disco = (cls) => `<div class="disco ${cls}" aria-hidden="true"></div>`;
const reel = (ph, idx, cls) => `<div class="reel ${cls}" data-fr="${cls}">${idx.map((i) => `<div class="reel-cell">${photo(ph[i], "", i)}</div>`).join("")}</div>`;
function ransom(word) {
  const st = ["r1", "r2", "r3", "r4", "r5"];
  return [...(word || "BFF")].map((ch, i) => (ch === " " ? `<i class="sp"></i>` : `<b class="${st[i % st.length]}">${esc(ch)}</b>`)).join("");
}
function filmTpl(o) {
  const ph = o.photos || [];
  return `
  <section class="page fm-left">
    <div class="fm-top"><span>002</span></div>
    ${cherries}
    ${disco("d1")}${disco("d2")}
    ${reel(ph, [0, 1], "rl")}
    <span class="tape-label t1" data-tb="l1">${esc(o.l1 || "cutiepie")}</span>
    ${kiss("k1")}
    <div class="fm-bottom"></div>
  </section>
  <section class="page fm-right">
    <div class="fm-top r"><span>№ ${esc(o.id || "0247")}</span></div>
    <h1 class="fm-mast fitw" data-tb="mast">${esc(o.masthead || "BIRTHDAY TIMES")}</h1>
    <div class="fm-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    <div class="fm-msg fit" data-base="15" data-tb="msg"><p>${or(o.message, SAMPLE.film)}</p></div>
    <div class="ransom" data-tb="s2">${ransom(o.s2 || "BFF")}</div>
    <span class="tape-label t2" data-tb="l2">${esc(o.l2 || "best friends")}</span>
    <span class="tape-label t3" data-tb="l3">${esc(o.l3 || "forever")}</span>
    ${reel(ph, [2, 3], "rr")}
    ${kiss("k2")}
    <span class="fm-xoxo" data-tb="s1">${esc(o.s1 || "XOXO")}</span>
    <div class="fm-bottom"></div>
  </section>`;
}

// ───────────── 7. Спорт (сагсан бөмбөг) ─────────────
const bball = (cls) => `<svg class="bball ${cls}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#e06a1f"/><circle cx="62" cy="62" r="40" fill="#b9520f" opacity=".35"/><circle cx="34" cy="30" r="14" fill="#f8b277" opacity=".55"/><g fill="none" stroke="#3a1a08" stroke-width="2.6"><path d="M2 50h96M50 2v96"/><path d="M16 16c14 12 14 56 0 68M84 16c-14 12-14 56 0 68"/></g></svg>`;
const doodle = {
  hoop: `<svg class="doodle hoop" viewBox="0 0 120 120" aria-hidden="true"><path d="M30 10h60v34H30z"/><path d="M48 24h24v20H48z"/><ellipse cx="60" cy="50" rx="26" ry="6"/><path d="M36 52l8 46M48 55l4 44M60 56v44M72 55l-4 44M84 52l-8 46M38 64h44M41 78h38M44 92h32"/></svg>`,
  ball: `<svg class="doodle dball" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><path d="M6 50h88M50 6v88M20 18c14 14 14 50 0 64M80 18c-14 14-14 50 0 64"/></svg>`,
  trophy: `<svg class="doodle trophy" viewBox="0 0 100 130" aria-hidden="true"><path d="M26 10h48v26c0 18-10 30-24 30S26 54 26 36z"/><path d="M26 18H12c0 18 8 26 16 26M74 18h14c0 18-8 26-16 26"/><path d="M42 66v18h16V66M30 84h40v12H30zM24 96h52v14H24z"/><path d="M50 26l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z"/></svg>`,
};
function bodyLines(text) {
  return esc(text).split("\n").map((l) => {
    const t = l.trim();
    if (!t) return `<span class="gap"></span>`;
    const letters = t.replace(/[^A-Za-zА-Яа-яЁёӨөҮү]/g, "");
    return letters.length > 2 && letters === letters.toUpperCase() ? `<b>${t}</b>` : `<span>${t}</span>`;
  }).join("");
}
function sport(o) {
  const ph = o.photos || [];
  const body = o.message && o.message.trim() ? bodyLines(o.message) : `<span class="ghost">${bodyLines(SAMPLE.sport)}</span>`;
  return `
  <section class="page sp-left">
    <div class="court"></div>
    <div class="sp-top"><span>002</span></div>
    ${doodle.hoop}
    <figure class="sp-poster" data-fr="poster">${photo(ph[0], "", 0)}</figure>
    <div class="sp-balls">${bball("b1")}${bball("b2")}${bball("b3")}</div>
    ${doodle.ball.replace('class="doodle dball"', 'class="doodle dball l"')}
    ${doodle.trophy}
    <div class="sp-bottom"></div>
  </section>
  <section class="page sp-right">
    <div class="court r"></div>
    <div class="sp-top r"><span>№ ${esc(o.id || "0247")}</span></div>
    <h1 class="sp-mast fit" data-base="40" data-tb="mast"><span>${esc(o.masthead || "BIRTHDAY TIMES")}</span></h1>
    <div class="sp-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    <div class="sp-body fit" data-base="10.5" data-tb="body">${body}</div>
    <figure class="sp-pol p1" data-fr="sp1">${photo(ph[1], "", 1)}</figure>
    <span class="sp-cap" data-tb="l1">${esc(o.l1 || "MY MVP")}</span>
    <figure class="sp-pol p2" data-fr="sp2">${photo(ph[2], "", 2)}</figure>
    <span class="sp-num" data-tb="s1">${esc(o.s1 || "#44")}</span>
    ${doodle.ball}
    <div class="sp-bottom"></div>
  </section>`;
}

// ───────────── 8. Хальсан захидал ─────────────
const negEdge = (side) => `<div class="neg-edge ${side}" aria-hidden="true"><span>FILM 135</span><span>7</span><span class="k">▮▯▮ ▯▮▯</span><span>100</span><span class="k">▯▮▮ ▮▯▮</span><span>6A</span><span>FILM 135</span></div>`;
const heartMail = `<svg class="heartmail" viewBox="0 0 120 70" aria-hidden="true"><path d="M4 22h34M2 32h36M6 42h30"/><path d="M68 62C50 48 44 36 48 24c3-10 16-12 22-2 6-10 20-8 22 2 3 12-4 24-24 38z"/><path d="M58 30c2-4 6-5 9-3"/></svg>`;
function missed(o) {
  const ph = o.photos || [];
  return `
  <section class="page ms-left">
    <div class="crease"></div>
    <div class="ms-top"><span>002</span></div>
    <div class="negative" data-fr="neg">
      ${negEdge("l")}
      <div class="neg-frames"><div class="neg-cell a">${photo(ph[0], "", 0)}</div><div class="neg-cell b">${photo(ph[1], "", 1)}</div></div>
      ${negEdge("r")}
    </div>
    <div class="ms-bottom"></div>
  </section>
  <section class="page ms-right">
    <div class="crease r"></div>
    <div class="ms-top r"><span>№ ${esc(o.id || "0247")}</span></div>
    <h1 class="ms-mast fitw" data-tb="mast">${esc(o.masthead || "MISSED YOU")}</h1>
    <div class="ms-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    <div class="ms-msg fit" data-base="21" data-tb="msg"><p>${or(o.message, SAMPLE.missed)}</p></div>
    ${heartMail}
    <div class="ms-bottom"></div>
  </section>`;
}

// ───────────── 9. Улаан үдэшлэг ─────────────
function wavyRect(x, y, w, h, amp = 3, per = 15) {
  // Долгионтой тэгш өнцөгт (мм), SVG path
  const pts = [];
  const edge = (x1, y1, x2, y2, nx, ny) => {
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(len / per * 16));
    for (let i = 0; i < n; i++) {
      const t = i / n, s = Math.sin((t * len / per) * Math.PI * 2) * amp;
      pts.push(`${(x1 + (x2 - x1) * t + nx * s).toFixed(2)},${(y1 + (y2 - y1) * t + ny * s).toFixed(2)}`);
    }
  };
  edge(x, y, x + w, y, 0, 1); edge(x + w, y, x + w, y + h, 1, 0); edge(x + w, y + h, x, y + h, 0, 1); edge(x, y + h, x, y, 1, 0);
  return `<svg class="wavy-frame" viewBox="0 0 210 297" preserveAspectRatio="none" aria-hidden="true"><polygon points="${pts.join(" ")}"/></svg>`;
}
const starSvg = (cls, fill) => `<svg class="pstar ${cls}" viewBox="0 0 100 95" aria-hidden="true"><path fill="${fill}" stroke="#fff" stroke-width="4" stroke-linejoin="round" d="M50 4l13 29 32 3-24 21 7 32-28-17-28 17 7-32L5 36l32-3z"/></svg>`;
const wine = (cls) => `<svg class="wine ${cls}" viewBox="0 0 60 130" aria-hidden="true"><path d="M8 6h44c2 30-6 52-22 54C14 58 6 36 8 6z" fill="#d9d9d9" stroke="#fff" stroke-width="3"/><path d="M10 26h40c-1 20-8 30-20 31-12-1-19-11-20-31z" fill="#7d7d7d"/><path d="M30 60v52M14 120c8-6 24-6 32 0" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M30 60v52M14 120c8-6 24-6 32 0" stroke="#bdbdbd" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="44" cy="6" r="5" fill="#111"/></svg>`;
const shades = (cls) => `<svg class="shades ${cls}" viewBox="0 0 120 50" aria-hidden="true"><path d="M8 12c10-10 24-8 26 4 2-12 16-14 26-4 4 16-8 30-26 36C16 42 4 28 8 12z" fill="#111" stroke="#fff" stroke-width="3"/><path d="M60 12c10-10 24-8 26 4 2-12 16-14 26-4 4 16-8 30-26 36-18-6-30-20-26-36z" fill="#111" stroke="#fff" stroke-width="3"/><path d="M50 20h22" stroke="#fff" stroke-width="3"/></svg>`;
function party(o) {
  const ph = o.photos || [];
  const words = (o.s1 || "happy Birthday").split(/\s+/).slice(0, 3);
  return `
  <section class="page pt-left">
    ${wavyRect(14, 16, 182, 266)}
    ${disco("pd")}
    ${wine("w1")}
    ${starSvg("s1", "#c9c9c9")}${starSvg("s2", "#d42a35")}${starSvg("s3", "#c9c9c9")}${starSvg("s4", "#1b1918")}${starSvg("s5", "#d42a35")}${starSvg("s6", "#bdbdbd")}
    <div class="pt-msg fit" data-base="15" data-tb="msg"><p>${or(o.message, SAMPLE.party)}</p></div>
    <figure class="pt-pol a" data-fr="pa"><i class="pt-tape"></i>${photo(ph[0], "", 0)}</figure>
    ${shades("g1")}
    <div class="pt-bottom"></div>
  </section>
  <section class="page pt-right">
    ${wavyRect(14, 16, 182, 266)}
    <div class="pt-top"><span>№ ${esc(o.id || "0247")}</span></div>
    <h1 class="pt-mast fitw" data-tb="mast">${esc(o.masthead || "BIRTHDAY TIMES")}</h1>
    <div class="pt-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    <div class="pt-ransom" data-tb="s1">${words.map((w) => `<div class="ransom">${ransom(w)}</div>`).join("")}</div>
    ${starSvg("s7", "#d42a35")}${starSvg("s8", "#bdbdbd")}${starSvg("s9", "#c9c9c9")}${starSvg("s10", "#1b1918")}${starSvg("s11", "#d42a35")}${starSvg("s12", "#c9c9c9")}
    <figure class="pt-pol b" data-fr="pb"><i class="pt-tape"></i>${photo(ph[1], "", 1)}<figcaption data-tb="l1">${esc(o.l1 || "Love you!")}</figcaption></figure>
    ${shades("g2")}${wine("w2")}
    <div class="pt-bottom"></div>
  </section>`;
}

// ───────────── 10. Энгийн мэндчилгээ (зөвхөн үг, хямд) ─────────────
function tulip(o) {
  return `
  <section class="page tu-left">
    <div class="tu-bg"></div>
    <div class="tu-top"><span>002</span></div>
    <div class="tu-bottom"></div>
  </section>
  <section class="page tu-right">
    <div class="tu-bg flip"></div>
    <div class="tu-top r"><span>№ ${esc(o.id || "0247")}</span></div>
    <h1 class="tu-mast fitw" data-tb="mast">${esc(o.masthead || "ХҮНДЭТ БАГШДАА")}</h1>
    <div class="tu-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    <div class="tu-msg fit" data-base="48" data-tb="msg"><p>${or(o.message, "Багш нарын\nбаярын мэнд хүргэе!")}</p></div>
    <div class="tu-bottom"></div>
  </section>`;
}

// ───────────── 11. Хаврын мэдээ (зөвхөн үг, хямд) ─────────────
function scallopRect(x, y, w, h, per = 12, bump = 5) {
  // Гараар зурсан мэт буржгар хүрээ (мм)
  const pts = [];
  const edge = (x1, y1, x2, y2) => {
    const len = Math.hypot(x2 - x1, y2 - y1), n = Math.max(2, Math.round(len / per)), d = len / n;
    const ux = (x2 - x1) / len, uy = (y2 - y1) / len, ox = uy, oy = -ux; // гадагш чиглэл
    for (let i = 0; i < n; i++) for (let k = 0; k < 14; k++) {
      const t = k / 14, a = d * (i + t) - d * 0.27 * Math.sin(2 * Math.PI * t), b = bump * (1 - Math.cos(2 * Math.PI * t)) / 2;
      pts.push(`${(x1 + ux * a + ox * b).toFixed(2)},${(y1 + uy * a + oy * b).toFixed(2)}`);
    }
  };
  edge(x, y, x + w, y); edge(x + w, y, x + w, y + h); edge(x + w, y + h, x, y + h); edge(x, y + h, x, y);
  return `<svg class="sp-frame" viewBox="0 0 210 297" preserveAspectRatio="none" aria-hidden="true"><polygon points="${pts.join(" ")}"/></svg>`;
}
const HEART_D = "M16 28.6S0 18.7 0 8.6C0 3.6 3.8 0 8.3 0c3.4 0 6.2 2 7.7 4.9C17.5 2 20.3 0 23.7 0 28.2 0 32 3.6 32 8.6c0 10.1-16 20-16 20z";
const twoHearts = (cls) => `<svg class="sp-hearts ${cls}" viewBox="-1 -1 50 42" aria-hidden="true"><path fill="#c8102e" transform="rotate(-8 16 14)" d="${HEART_D}"/><path fill="#c8102e" stroke="#fff" stroke-width="2.6" transform="translate(19 14) scale(.82) rotate(6 16 14)" d="${HEART_D}"/></svg>`;
function spring(o) {
  return `
  <section class="page sp-left">
    <div class="sp-top"><span>002</span></div>
    ${scallopRect(20, 30, 172, 244)}
    <div class="sp-hl" data-fr="hl">${twoHearts("big")}</div>
    <div class="sp-bottom"></div>
  </section>
  <section class="page sp-right">
    <div class="sp-top r"><span>№ ${esc(o.id || "0247")}</span></div>
    <h1 class="sp-mast fitw" data-tb="mast">${esc(o.masthead || "ХАВРЫН МЭДЭЭ")}</h1>
    <div class="sp-dateline"><span>Зөвхөн түүнд, Улаанбаатар</span><span>${dateMn(o.date)}</span></div>
    ${scallopRect(26, 60, 160, 214)}
    <div class="sp-hs" data-fr="hs">${twoHearts("small")}</div>
    <div class="sp-msg fit" data-base="34" data-tb="msg"><p>${or(o.message, "Сэтгэлийн\nбулаг минь\nчамруу\nүерлэлээ\nхайрт минь...")}</p></div>
    <div class="sp-bottom"></div>
  </section>`;
}

// ───────────── 12. Нөхөртөө (хар цагаан, гар бичмэл) ─────────────
const HB = {
  lt: "Хайрт минь, төрсөн өдрийн мэнд хүргэе! Чамтай хамт өнгөрүүлсэн өдөр бүр миний амьдралын хамгийн гэрэлтэй хуудас. Ямар ч үед намайг дэмжиж, инээлгэж байдагт чинь баярлалаа.\n(Чи бол миний хамгийн сайн найз шүү.)",
  lb: "Хүүхдүүд маань аавдаа хэлэх үгтэй:\n— Аав минь, бидэнтэй тоглож, биднийг хамгаалдагт баярлалаа!\n— Аав аа, бид чамдаа маш их хайртай шүү!",
  col: "Хайртай минь, чамтай анх учирсан тэр өдрөөс хойш амьдрал минь өөр өнгөөр гэрэлтсэн. Хамтдаа инээж, хамтдаа даван туулж, хамтдаа мөрөөдсөн бүхэнд баярлалаа. Чи бол миний түшиг тулгуур, миний хамгийн сайн найз. Энэ шинэ насандаа эрүүл энх, аз жаргалтай байгаарай ❤",
  rb: "Энэ жил ч гэсэн хамтдаа олон сайхан дурсамж бүтээе. Чамдаа үргэлж хайртай шүү — чиний эхнэр.",
};
// Гараар зурсан мэт хар бэхэн чимэглэл
const inkHeart = (cls, fill = false) => `<svg class="ink ${cls}" viewBox="0 0 60 54" aria-hidden="true"><path d="M30 50C14 38 3 28 4 16 5 7 13 2 20 4c5 1 8 5 10 10 2-6 6-10 12-11 8-1 15 5 14 14-1 12-14 22-26 33z" ${fill ? 'fill="#1b1b1b"' : 'fill="none"'}/><path d="M9 15c1-4 4-6 7-6" fill="none"/></svg>`;
const inkStar = (cls) => `<svg class="ink ${cls}" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 3c1 9 3 14 17 17-14 2-16 7-17 17-2-10-4-15-17-17 13-3 16-8 17-17z" fill="none"/></svg>`;
const inkArrow = (cls) => `<svg class="ink ${cls}" viewBox="0 0 120 70" aria-hidden="true"><path d="M6 10c20 2 38 10 52 24 12 12 26 22 52 24" fill="none"/><path d="M96 46l14 12-17 6" fill="none"/></svg>`;
const inkSquiggle = (cls) => `<svg class="ink ${cls}" viewBox="0 0 200 20" aria-hidden="true"><path d="M3 12c12-10 22 10 34 0s22 10 34 0 22 10 34 0 22 10 34 0 22 10 34 0" fill="none"/></svg>`;
const inkLeaf = (cls) => `<svg class="ink ${cls}" viewBox="0 0 80 120" aria-hidden="true"><path d="M40 118C38 80 40 40 46 4" fill="none"/><path d="M42 88c-14-2-26-12-28-26 14 0 26 10 28 26zM43 64c12-4 22-16 22-30-14 4-22 16-22 30zM44 42c-10-4-18-14-18-26 12 2 18 12 18 26z" fill="none"/></svg>`;
function husband(o) {
  const ph = o.photos || [];
  return `
  <section class="page hb-left">
    <div class="hb-top"><span>002</span></div>
    <div class="hb-txt hb-lt fit" data-base="15" data-tb="note"><p>${or(o.note, HB.lt)}</p></div>
    <figure class="hb-ph hb-pl" data-fr="pl">${photo(ph[1], "", 1, { gray: true })}<i class="hb-tape a"></i><i class="hb-tape b"></i></figure>
    <div class="hb-deco" data-fr="dl1">${inkHeart("h1")}${inkHeart("h2", true)}${inkStar("s1")}</div>
    <div class="hb-deco" data-fr="dl2"><span class="hb-tag">my love ♡</span>${inkArrow("a1")}</div>
    ${inkLeaf("lf1")}
    <div class="hb-txt hb-lb fit" data-base="14" data-tb="t1"><p>${or(o.t1, HB.lb)}</p></div>
    <div class="hb-bottom"></div>
  </section>
  <section class="page hb-right">
    <div class="hb-top r"><span>№ ${esc(o.id || "0247")}</span></div>
    <h1 class="hb-mast fitw" data-tb="mast">${esc(o.masthead || "BIRTHDAY TIMES")}</h1>
    <div class="hb-dateline"><span>Улаанбаатар, Монгол</span><span>${dateMn(o.date)}</span></div>
    ${inkStar("s2")}${inkStar("s3")}
    <figure class="hb-ph hb-pr" data-fr="pr">${photo(ph[0], "", 0, { gray: true })}<i class="hb-corner tl"></i><i class="hb-corner tr"></i><i class="hb-corner bl"></i><i class="hb-corner br"></i></figure>
    <div class="hb-ribbon" data-tb="l1">${esc(o.l1 || "Happy Birthday, хайрт минь!")}</div>
    <div class="hb-deco" data-fr="dr1">${inkHeart("h3")}${inkHeart("h4", true)}</div>
    ${inkSquiggle("sq1")}
    <div class="hb-txt hb-col fit" data-base="15" data-tb="msg"><p>${or(o.message, HB.col)}</p></div>
    <div class="hb-txt hb-rb fit" data-base="14" data-tb="t2"><p>${or(o.t2, HB.rb)}</p></div>
    <div class="hb-stamp">${stamp("♥")}</div>
    <div class="hb-bottom"></div>
  </section>`;
}

// ───── Шинэ жилийн сонин: агаарын шуудангийн хүрээтэй, 3 баганатай ─────
const NYW = {
  couple: { w: "хайрт", instr: "хайртаар", voc: null, gen: null },
  mom: { w: "ээж", instr: "ээжээр", voc: "ээж ээ", gen: "ээжийн" },
  dad: { w: "аав", instr: "ааваар", voc: "аав аа", gen: "аавын" },
  friend: { w: "найз", instr: "найзаар", voc: null, gen: null },
};
export const NY_VARIANTS = {
  couple: { label: "Хайртдаа", qa: ["Энэ жилийн хамгийн гоё өдөр аль нь байсан бэ?", "Хамгийн их инээлгэсэн зүйл юу вэ?", "Шинэ онд юуг хүсэж байна?"] },
  mom: { label: "Ээждээ", qa: ["Таны залуу насны хамгийн гоё дурсамж юу вэ?", "Бидэнд өгөх нэг зөвлөгөө?", "Шинэ онд юу хүсэж байна?"] },
  dad: { label: "Аавдаа", qa: ["Таны залуу насны хамгийн гоё дурсамж юу вэ?", "Бидэнд өгөх нэг зөвлөгөө?", "Шинэ онд юу хүсэж байна?"] },
  friend: { label: "Найздаа", qa: ["Бидний анх танилцсан өдрийг санаж байна уу?", "Хамгийн их инээлгэсэн зүйл юу вэ?", "Шинэ онд юуг хүсэж байна?"] },
};
export const nyVariant = (o) => (NY_VARIANTS[o?.nyv] ? o.nyv : "couple");
function nyCopy(v, yr, next) {
  const k = NYW[v], par = v === "mom" || v === "dad";
  if (par) return {
    price: "Үнэ: талархал", nameS: v === "mom" ? "Сарантуяа" : "Батбаяр",
    sub: "Редакц санал нэгтэй шийдэв: энэ гэр бүлийн зүрх, бидний хамгийн том дэмжигч бол та.",
    letterHead: "Хүүхдүүдийн үг",
    letterS: `${k.voc[0].toUpperCase() + k.voc.slice(1)}, энэ жил ч гэсэн биднийг үргэлж дэмжиж, санаа тавьсанд баярлалаа. Таны хайр, халамж бидний хамгийн том хүч. Та бол бидний бахархал.`,
    signWord: "Хайртай", fromS: "Хүүхдүүд чинь",
    momentsHead: "Гэр бүлийн 5 дурсамж",
    momentsS: ["2-р сар · Цагаан сараар бүгдээрээ", "5-р сар · Зуслан руу нүүсэн", "7-р сар · Наадмаар хөдөө", "9-р сар · Хичээлийн шинэ жил", "12-р сар · Анхны цас"],
    whyS: "Учир нь та хэчнээн завгүй байсан ч бидний төлөө үргэлж цаг гаргадаг.",
    listHead: `${next} онд танд өгөх 3 амлалт`, listS: ["Илүү олон удаа ирж уулзана", "Хамтдаа аялалд гарна", "Өдөр бүр утасдана"],
    news: () => `Эх сурвалжийн мэдээлснээр шинэ жилийн ширээн дээр ${k.gen} гарын амттай хоол заавал байх болно. Гэр бүлийнхэн бүгдээрээ ирэхээр төлөвлөж байна.`,
    greet: () => `Шинэ оны мэнд хүргэе, ${k.voc}!`, greetSub: "Эрүүл энх, аз жаргалтай байгаарай <3",
    qaS: ["Аавтайгаа анх танилцсан тэр бүжгийн үдэш.", "Хүнд сайн хандвал сайн нь өөрт чинь эргэж ирнэ.", "Хүүхдүүд маань эрүүл, аз жаргалтай байхыг."],
    stats: ["удаа гэртээ хамт хооллосон", "удаа утсаар ярьсан", "удаа «идсэн үү?» гэж асуусан", "удаа бидний төлөө санаа зовсон"],
    numsS: ["52", "300", "1000", "∞"],
    weather: "гэрт дулаахан, бууз уурлана.",
    ads: () => [["ТАЛАРХАЛ", `Бүх зүйлийн төлөө баярлалаа, ${k.voc}.`], ["ХАЙЖ БАЙНА", "Таны гарын амттай хоол. Шинэ жилээр гэртээ очно."], ["МЭДЭГДЭЛ", `${next} онд илүү олон удаа утасдаж, уулзахаа амлаж байна.`]],
  };
  const friend = v === "friend";
  return {
    price: friend ? "Үнэ: нэг аяга кофе" : "Үнэ: хайр", nameS: friend ? "Номин" : "Тэмүүлэн",
    sub: friend ? "Редакц санал нэгтэй шийдэв: энэ жил хамгийн их инээлгэсэн, хамгийн их дэмжсэн найз бол чи."
      : "Редакц санал нэгтэй шийдэв: энэ жил хамгийн их инээлгэсэн, хамгийн их тэвэрсэн хүн бол чи.",
    letterHead: friend ? "Найзын үг" : "Хайрын захидал",
    letterS: friend ? "Хэцүү үед хажууд байж, гоё үед хамт инээсэнд баярлалаа. Чамтай найз болсон нь миний аз. Ирэх жил ч гэсэн хамтдаа олон гоё дурсамж бүтээцгээе."
      : "Энэ жил бид хамтдаа олон зүйлийг даван туулсан. Хэцүү өдөр ч, гоё өдөр ч хажууд минь байсанд баярлалаа. Чамгүйгээр энэ жил ийм гоё болохгүй байсан.",
    signWord: friend ? "Найз чинь" : "Хайртай", fromS: friend ? "Ану" : "Анужин",
    momentsHead: friend ? `Бидний ${yr} оны 5 мөч` : `${yr} оны онцлох 5 мөч`,
    momentsS: ["3-р сар · Анх хамтдаа аялсан", "5-р сар · Бороонд норсон өдөр", "7-р сар · Наадмаар хөдөө", "9-р сар · Шөнөжин ярьсан", "12-р сар · Анхны цас"],
    whyS: friend ? "Учир нь чи хэзээ ч залгахад утсаа авдаг, хамгийн муу хошигнолд минь ч инээдэг."
      : "Учир нь чи өдөр бүр намайг инээлгэж, хэцүү үед минь хамгийн түрүүнд хажууд ирдэг.",
    listHead: `${next} онд хамт хийх 3 зүйл`,
    listS: friend ? ["Далайд хамт аялах", "Дуртай хамтлагийн тоглолт үзэх", "Хамт шинэ спорт сурах"] : ["Далайд хамт аялах", "Хамт бүжиглэж сурах", "Ням гаригийн өглөөний цай"],
    news: (n) => friend ? `Эх сурвалжийн мэдээлснээр ${n} ${next} онд ч гэсэн хамгийн инээдтэй мэмүүдийг илгээх төлөвтэй байна. Редакц бэлэн байна.`
      : `Эх сурвалжийн мэдээлснээр ${n} ${next} онд ч гэсэн хамгийн их хайрлагдах хүн хэвээр үлдэнэ. Редакц энэ мэдээг баталж байна.`,
    greet: (n) => `Шинэ оны мэнд хүргэе, ${n}!`, greetSub: friend ? `${next} он ч гэсэн найзууд хэвээрээ <3` : `${next} он ч гэсэн хамтдаа <3`,
    qaS: friend ? ["Мэдээж. Автобусанд суудал булаалдаад найзууд болсон.", "Шөнө дунд бууз хайж хотыг тойрсон тэр өдөр.", "Бид хоёр ирэх жил хамтдаа далай харахыг."]
      : ["Анхны цас орсон өдөр гудамжаар алхсан минь.", "Хоол хийх гээд гал тогоогоо утаагаар дүүргэсэн.", "Ирэх жил ч гэсэн яг ингэж хамтдаа байхыг."],
    stats: friend ? ["удаа хамт кино үзсэн", "аялал, гадагш гарсан өдөр", "аяга кофе хамт уусан", "мессеж, мэм илгээлцсэн"]
      : ["удаа хамт кино үзсэн", "аялал, гадагш гарсан өдөр", "аяга кофе хамт уусан", "удаа «хайртай шүү» гэсэн"],
    numsS: ["24", "17", "130", "∞"],
    weather: friend ? "найзуудтайгаа дулаахан, инээдээр бүрхэг." : "зүрхэнд дулаахан, хайраар бүрхэг.",
    ads: (n) => friend ? [["ХАЙЖ БАЙНА", `${next} онд ч гэсэн хамт галзуурах найз. Туршлагатай. Холбоо барих: ${n}`], ["ОЛДСОН", "Хамгийн шилдэг найз. Эзэн нь би. Буцааж өгөхгүй."], ["ЗАРНА", `Зарахгүй. Чамтай өнгөрүүлсэн ${yr} он үнэлж баршгүй.`]]
      : [["ХАЙЖ БАЙНА", `${next} онд ч гэсэн хамт байх нэг хүн. Туршлагатай. Холбоо барих: ${n}`], ["ОЛДСОН", `Миний зүрх. Эзэн нь ${n}. Буцааж өгөхгүй.`], ["ЗАРНА", `Зарахгүй. Чамтай өнгөрүүлсэн ${yr} он үнэлж баршгүй.`]],
  };
}
const filled = (v) => v != null && String(v).trim() !== "";
const nyPh = (ph, i, cls, cap) => `<figure class="ny-ph ${cls}" data-fr="ny${i}">${photo(ph[i], "", i, { gray: true })}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
const nyTop = (mast, right, yr) => `
    <div class="ny-top">
      <div class="ny-side">@zuvhuntuund</div>
      <div class="ny-badge"><div class="ny-bt fitw" data-tb="mast">${esc(mast)}</div><div class="ny-bn">ДУГААР № ${yr}</div></div>
      <div class="ny-side r">${right}</div>
    </div>`;
const nyStrip = (left, pill, right) => `<div class="ny-strip"><span>${left}</span><span class="ny-pill">${pill}</span><span class="ny-it">${right}</span></div>`;
function newyear(o) {
  const ph = o.photos || [];
  const v = nyVariant(o), k = NYW[v];
  const p = parseDate(o.date);
  const yr = p ? (p.m >= 7 ? p.y : p.y - 1) : new Date().getFullYear();
  const next = yr + 1;
  const c = nyCopy(v, yr, next);
  const mast = o.masthead || "ЗӨВХӨН ТҮҮНД ТАЙМС";
  const nm = or(o.name, c.nameS);
  const greetName = k.voc ? "" : nm;
  const from = or(o.from, c.fromS);
  const dShort = p ? `${p.y}.${pad(p.m)}.${pad(p.d)}` : "";
  const W = k.w[0].toUpperCase() + k.w.slice(1);
  const ag = (...vals) => (vals.some(filled) ? "" : " ny-allghost");
  const moments = [0, 1, 2, 3, 4].map((i) => `<li>${or(o.wishes?.[i], c.momentsS[i])}</li>`).join("");
  const plans = ["l1", "l2", "l3"].map((f, i) => `<li>${or(o[f], c.listS[i])}</li>`).join("");
  const qa = (o.qa || []).filter((x) => filled(x.q)).slice(0, 4);
  const qaItems = qa.map((x, i) => `<p class="q">— ${esc(x.q)}</p><p class="a">— ${or(x.a, c.qaS[i] || "Хариултаа энд бичнэ.")}</p>`);
  // Захиалга бүрээр «Тоогоор», «Зар мэдээ» хэсгийг хасаж болно
  const noNums = !!o.nyx?.includes("nums"), noAds = !!o.nyx?.includes("ads"), wide = noNums && noAds;
  const qaFront = !!o.nyx?.includes("qafront"); // ярилцлагыг нүүр хуудсанд гаргана
  const split = wide && !qaFront && qa.length > 1 ? qa.length - 1 : qa.length; // өргөн хувилбарт сүүлийн асуултыг дунд баганад гаргана
  const qaHtml = qaItems.slice(0, split).join("");
  const nums = o.nums || [];
  const stats = c.stats.map((lab, i) => `<div class="ny-stat"><b>${i === 3 && !filled(nums[3]) ? "∞" : or(nums[i], c.numsS[i])}</b><span>${lab}</span></div>`).join("");
  const ads = c.ads(nm).map(([t, txt]) => `<div class="ny-ad"><b>${t}</b><span>${txt}</span></div>`).join("");
  const news = filled(o.t1) ? nl(o.t1) : c.news(nm);
  const pill = [qaFront ? "Онцгой мэдээ" : "Ярилцлага", !noNums && "Тоо баримт", !noAds && "Зар", wide && "Зураг"].filter(Boolean).join(" · ");
  const weather = `<div class="ny-box"><b>Цаг агаарын мэдээ</b><span>Шинэ жилийн шөнө: ${c.weather} Агаарын хэм +∞°.</span></div>`;
  const qaSec = `<h3 class="ny-h">Онцгой ярилцлага: ${k.voc ? W : nm}</h3>`;
  const qaBody = `<div class="ny-qa fit${ag(...qa.slice(0, split).map((x) => x.a))}" data-base="10.9" data-tb="qa">${qaHtml}</div>`;
  const letterSec = `<div class="ny-sec${ag(o.message)}">
          <h3 class="ny-h">${c.letterHead}</h3>
          <div class="ny-txt ny-letter fit" data-base="10.9" data-tb="msg"><p>${or(o.message, c.letterS)}</p></div>
          <p class="ny-sign">${c.signWord}, ${from}</p>
        </div>`;
  const momentsSec = `<div class="ny-sec${ag(...(o.wishes || []))}">
          <h3 class="ny-h">${c.momentsHead}</h3>
          <ul class="ny-list">${moments}</ul>
        </div>`;
  const newsSec = `<h3 class="ny-h">Онцгой мэдээ</h3>
        <div class="ny-txt ny-news fit" data-base="10.9" data-tb="t1"><p>${news}</p></div>`;
  const backRest = wide ? `<div class="ny-wide">
        ${nyPh(ph, 4, "g w1")}
        <div class="ny-col">
          ${split < qa.length ? `<div class="ny-qa fit${ag(qa[split].a)}" data-base="10.9" data-tb="qa2">${qaItems[split]}</div>` : ""}
          ${weather}
        </div>
        <div class="ny-col">${nyPh(ph, 5, "g b3")}</div>
      </div>` : `<div class="ny-col">
        ${noNums ? "" : `<h3 class="ny-h">Тоогоор: ${yr} он</h3>
        ${stats}`}
        ${nyPh(ph, 4, "g b2")}
        ${weather}
      </div>
      <div class="ny-col">
        ${noAds ? "" : `<h3 class="ny-h">Зар мэдээ</h3>
        ${ads}`}
        ${nyPh(ph, 5, "g b3")}
      </div>`;
  return `
  <section class="page ny-page ny-back ny-v-${v}">
    <div class="ny-in">
    ${nyTop(mast, "2-р нүүр", next)}
    <div class="ny-title b">ШИНЭ ЖИЛ</div>
    ${nyStrip(dateMn(o.date), pill, c.price)}
    ${qaFront && wide ? `<div class="ny-cols two">
      <div class="ny-col">
        ${nyPh(ph, 4, "g w1")}
        ${nyPh(ph, 3, "g b1")}
      </div>
      <div class="ny-col">
        ${newsSec}
        ${momentsSec}
        ${nyPh(ph, 5, "g b3")}
        ${weather}
      </div>
    </div>` : `<div class="ny-cols">
      <div class="ny-col">
        ${qaFront ? `${newsSec}
        ${momentsSec}
        ${nyPh(ph, 3, "g b1")}` : `${qaSec}
        ${nyPh(ph, 3, "g b1")}
        ${qaBody}`}
      </div>
      ${backRest}
    </div>`}
    <div class="ny-brand"><b>&lt;3 Зөвхөн түүнд цэцэгс</b><span>Энэ сонинг цэцгийн баглаанд ороож, зөвхөн түүнд зориулан хэвлэв.</span><span class="u">bouquet.zuvhuntuund.com</span></div>
    </div>
  </section>
  <section class="page ny-page ny-front ny-v-${v}">
    <div class="ny-in">
    ${nyTop(mast, dShort, next)}
    <div class="ny-title">ШИНЭ ЖИЛ</div>
    ${nyStrip(dateMn(o.date), `Шинэ жилийн тусгай дугаар · ${NY_VARIANTS[v].label}`, c.price)}
    <div class="ny-head">
      <h2 class="fitw" data-tb="headline">Оны шилдэг ${k.w}: ${nm}</h2>
      <p>${c.sub}</p>
    </div>
    <div class="ny-cols">
      <div class="ny-col">
        ${qaFront ? `${qaSec}
        ${nyPh(ph, 1, "g f1")}
        ${qaBody}` : `${letterSec}
        ${momentsSec}
        ${nyPh(ph, 1, "g f1")}`}
      </div>
      <div class="ny-col">
        ${nyPh(ph, 0, "g hero")}
        <div class="ny-sec${ag(o.t2)}">
          <h3 class="ny-h">Оны шилдэг ${k.w}</h3>
          <div class="ny-txt ny-why fit" data-base="10.9" data-tb="t2"><p>${nm} ${yr} оны шилдэг ${k.instr} шалгарлаа. ${or(o.t2, c.whyS)}</p></div>
        </div>
        <div class="ny-sec${ag(o.l1, o.l2, o.l3)}">
          <h3 class="ny-h">${c.listHead}</h3>
          <ol class="ny-list n">${plans}</ol>
        </div>
      </div>
      <div class="ny-col">
        ${qaFront ? letterSec : newsSec}
        ${nyPh(ph, 2, "g f3")}
        <div class="ny-greet"><b>${c.greet(greetName)}</b><span>${c.greetSub}</span></div>
      </div>
    </div>
    <div class="ny-foot"><span>Энэ сонинг ${filled(o.from) ? `${esc(o.from)} танд зориулан захиалав` : "танд зориулан хэвлэв"}</span><span class="u">bouquet.zuvhuntuund.com</span></div>
    </div>
  </section>`;
}

export const MASTHEADS = ["BIRTHDAY TIMES", "ХҮНДЭТ БАГШДАА", "MISSED YOU", "ВАЛЕНТИНЫ МЭДЭЭ", "ХАВРЫН МЭДЭЭ", "БАЯРЫН МЭДЭЭ", "ЭЭЖИЙН МЭДЭЭ", "НАЙЗЫН МЭДЭЭ", "ЗӨВХӨН ТҮҮНД ТАЙМС", "ШИНЭ ЖИЛИЙН МЭДЭЭ"];

export const CHEAP_TEMPLATES = ["tulip", "spring"];
export const TEMPLATES = {
  tulip: { label: "Энгийн мэндчилгээ", cheap: true, mast: "ХҮНДЭТ БАГШДАА", render: tulip, photos: [], fields: ["masthead", "message"] },
  spring: { label: "Хаврын мэдээ", cheap: true, mast: "ХАВРЫН МЭДЭЭ", render: spring, photos: [], fields: ["masthead", "message"] },
  newyear: { label: "Шинэ жилийн сонин", mast: "ЗӨВХӨН ТҮҮНД ТАЙМС", render: newyear, photos: ["Гол зураг (нүүр, дунд багана)", "Нүүр, зүүн баганын зураг", "Нүүр, баруун баганын зураг", "Ярилцлагын зураг (ар нүүр)", "Ар нүүр, дунд баганын зураг", "Ар нүүр, баруун баганын зураг"], fields: ["name", "masthead", "ny", "message", "qa"] },
  husband: { label: "Нөхөртөө", render: husband, photos: ["Баруун нүүрний гол зураг", "Зүүн нүүрний том зураг"], fields: ["masthead", "message", "hbtexts"] },
  letter: { label: "Захидал сонин", render: letter, photos: ["Том зураг (зүүн нүүр)", "Фото бүхээг 1", "Фото бүхээг 2", "Фото бүхээг 3"], fields: ["name", "masthead", "headline", "message", "captions"] },
  news: { label: "Хар цагаан сонин", render: news, photos: ["Гол зураг (баруун нүүр)", "Зураг 2", "Зураг 3", "Зураг 4"], fields: ["name", "occasion", "edition", "masthead", "qa", "message", "captions"] },
  polaroid: { label: "Ягаан polaroid", render: polaroid, photos: ["Гол зураг (баруун нүүр)", "Зураг 2", "Зураг 3", "Зураг 4"], fields: ["name", "masthead", "message", "wishes", "captions"] },
  party: { label: "Улаан үдэшлэг", render: party, photos: ["Зүүн polaroid", "Баруун polaroid"], fields: ["masthead", "message", "partylabels"] },
  missed: { label: "Хальсан захидал", render: missed, photos: ["Хальсны дээд зураг", "Хальсны доод том зураг"], fields: ["masthead", "message"] },
  sport: { label: "Спорт", render: sport, photos: ["Том постер зураг (зүүн нүүр)", "Баруун зураг 1", "Баруун зураг 2"], fields: ["masthead", "message", "sportlabels"] },
  film: { label: "Кино хальс", render: filmTpl, photos: ["Зүүн хальс 1", "Зүүн хальс 2", "Баруун хальс 1", "Баруун хальс 2"], fields: ["masthead", "message", "labels", "stickers"] },
  scrap: { label: "Скрапбүүк", render: scrap, photos: ["Гол зураг (маркан хүрээ)"], fields: ["masthead", "message", "stickers"] },
  booth: { label: "Фото бүхээг", render: booth, photos: ["Хальсан зураг 1 (дээд)", "Хальсан зураг 2 (доод)", "Бүхээг 1", "Бүхээг 2", "Бүхээг 3", "Бүхээг 4"], fields: ["masthead", "tofrom", "note", "message"] },
};

export function renderSheet(el, order) {
  const t = TEMPLATES[order.template] || TEMPLATES.news;
  el.className = `sheet t-${order.template}`;
  el.innerHTML = t.render(order);
  const tx = order.tx?.[order.template] || {};
  el.querySelectorAll("[data-fr]").forEach((n) => {
    const v = tx["fr_" + n.dataset.fr];
    if (!v) return;
    if (v.dx || v.dy) n.style.translate = `${v.dx || 0}mm ${v.dy || 0}mm`;
    if (v.s && v.s !== 1) n.style.scale = v.s;
    if (v.r) n.style.rotate = `${v.r}deg`;
  });
  el.querySelectorAll("[data-tb]").forEach((n) => {
    const v = tx[n.dataset.tb];
    if (!v) return;
    if (v.dx || v.dy) n.style.translate = `${v.dx || 0}mm ${v.dy || 0}mm`;
    if (v.s && v.s !== 1) n.dataset.s = v.s;
    if (v.c) { n.style.setProperty("--tc", v.c); n.classList.add("tc"); }
  });
  fitAll(el);
  rescueLost(el);
  markSpill(el);
}

// Чирж хуудасны гадагш гаргасан (сонины дотор огт харагдахгүй болсон) текст, зургийг анхны байрлал руу буцаана
function rescueLost(el) {
  const sr = el.getBoundingClientRect();
  if (sr.width <= 0) return;
  el.querySelectorAll("[data-fr], [data-tb]").forEach((n) => {
    if (!n.style.translate) return;
    const r = n.getBoundingClientRect();
    if (r.width <= 0 && r.height <= 0) return;
    if (r.right < sr.left || r.left > sr.right || r.bottom < sr.top || r.top > sr.bottom) n.style.translate = "";
  });
}

// Зөөсөн зураг/текст нөгөө нүүр рүү гарвал хайчлагдахгүй, нөгөө нүүрний дээр харагдана
export function markSpill(el) {
  el.querySelectorAll(".page").forEach((pg) => {
    const pr = pg.getBoundingClientRect();
    const out = pr.width > 0 && [...pg.querySelectorAll("[data-fr], [data-tb]")].some((n) => {
      if (!n.style.translate) return false;
      const r = n.getBoundingClientRect();
      return r.left < pr.left - 1 || r.right > pr.right + 1 || r.top < pr.top - 1 || r.bottom > pr.bottom + 1;
    });
    pg.classList.toggle("spill", out);
  });
}

export function fitAll(root) {
  root.querySelectorAll("[data-tb]:not(.fit):not(.fitw)").forEach((el) => {
    el.style.fontSize = "";
    const s = parseFloat(el.dataset.s) || 1;
    if (s !== 1) el.style.fontSize = parseFloat(getComputedStyle(el).fontSize) * s + "px";
  });
  root.querySelectorAll(".fitw").forEach((el) => {
    el.style.fontSize = "";
    let size = parseFloat(getComputedStyle(el).fontSize);
    let guard = 0;
    while (el.scrollWidth > el.clientWidth + 1 && size > 8 && guard++ < 80) {
      size *= 0.97;
      el.style.fontSize = size + "px";
    }
    const s = parseFloat(el.dataset.s) || 1;
    if (s !== 1) { el.style.fontSize = size * s + "px"; el.style.overflow = "visible"; }
  });
  root.querySelectorAll(".fit").forEach((el) => {
    let size = parseFloat(el.dataset.base) || 12;
    el.style.fontSize = size + "pt";
    let guard = 0;
    while (el.scrollHeight > el.clientHeight + 1 && size > 5 && guard++ < 80) {
      size -= 0.25;
      el.style.fontSize = size + "pt";
    }
    const s = parseFloat(el.dataset.s) || 1;
    if (s !== 1) { el.style.fontSize = size * s + "pt"; el.style.overflow = "visible"; }
  });
}
