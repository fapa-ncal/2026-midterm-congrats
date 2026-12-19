const T = {
 zh:{
  eyebrow:"FAPA 北加州分會・恭賀信工具",
  title:"一起來恭喜你選區的當選人！",
  lede:"<p>想讓美國政治人物更了解、更支持台灣，就從一封溫暖的恭喜信開始吧！輸入 zip code，就能找到你選區 2026 年 11 月選出的國會議員、州參議員、州眾議員和市長，點連結就能用我們的範本寄出恭喜信。</p><div class=\"scope\"><small>本次涵蓋範圍（FAPA 北加州分會）：</small><ul><li>國會：CA-9 至 CA-21</li><li>州參議員：SD-4、SD-10、SD-12、SD-14、SD-16</li><li>州眾議員：AD-9、AD-13 至 AD-33、AD-35</li></ul><small>不在範圍內的朋友，也歡迎自行找到你的議員送出祝福！</small></div>",
  nameLabel:"你的名字（英文，會自動填進信裡；可不填）", namePh:"例如 Jenny Lin",
  label:"你的 zip code",
  go:"查詢",
  hint:"一個 zip code 可能跨好幾個選區，百分比是該 zip code 住在各選區的人口比例。要確認單一地址，請用<a href=\"https://findyourrep.legislature.ca.gov/\" target=\"_blank\" rel=\"noopener\">加州議會官方查詢</a>。",
  example:"範例",
  bad:"請輸入 5 位數的加州 zip code。",
  none:"找不到這個 zip code。請確認是加州的 zip code，或改用加州議會官方查詢。",
  cd:"美國國會眾議員", cdWhen:"2027 年 1 月 3 日就職",
  sd:"加州州參議員", sdWhen:"2026 年 12 月 7 日就職",
  ad:"加州州眾議員", adWhen:"2026 年 12 月 7 日就職",
  mayor:"市長", mayorWhen:"依郵遞區名稱比對，請確認你住在該市範圍內",
  ofZip:"的人口",
  isNew:"新當選", reElected:"連任", pend:"尚未正式宣布當選", leadVs:"目前領先，結果確定後再寄信。對手：", pending:"尚未宣布結果",
  form:"開啟聯絡表單", copyEmail:"複製信箱", mailto:"寄信", gmail:"用 Gmail 寄信", outlook:"用 Outlook 寄信（個人帳號）", outlookWork:"用 Outlook 寄信（工作／學校帳號）", defaultMail:"用預設郵件程式寄信", longMail:"信件較長，部分郵件程式可能截斷內容，建議改用「複製寫給這位的信」。", mailApp:"用手機郵件 App 寄信", copyLetter:"複製寫給這位的信", gmailApp:"用 Gmail App 寄信", copied:"已複製", copyManual:"請手動複製",
  cdOut:"不在本工具範圍（本工具只涵蓋 CA-9 至 CA-21）。",
  sdOdd:"這個州參議員選區今年沒有改選。",
  sdOut:"這個選區今年有改選，但不在本工具範圍。",
  adOut:"不在本工具範圍。",
  wiener:"1 月 3 日前請寄到他的州參議員辦公室。",
  after127:"新科州參議員的辦公室網站 12 月 7 日就職後才會換成他的頁面。",
  campaignEmail:"這是競選期間的信箱，就職後會有新的官方信箱。",
  curOffice:"這是目前職位的信箱，就職後會有新的官方信箱。",
  bothEmail:"會同時寄到目前職位的信箱和競選信箱，就職後會有新的官方信箱。",
  asmNew:"12 月 7 日就職後，官方信箱會公布在 assembly.ca.gov。在那之前請透過競選網站聯絡。",
  called:"已確定", landslideNew:"挑戰者大幅領先", landslideRe:"現任者大幅領先", leading:"領先，尚未宣布", close:"差距很小，尚未宣布",
  cityWeb:"市政府網站",
  chooseQ:"你是 FAPA 會員嗎？",
  memberT:"我是 FAPA 會員", memberD:"使用 FAPA 北加州分會的恭喜信範本",
  friendT:"我不是 FAPA 會員，但我關心台灣", friendD:"使用一般的個人恭喜信範本",
  roleMember:"目前使用：FAPA 會員版範本", roleFriend:"目前使用：一般版範本", switchRole:"切換",
  noMayor:"市長沒有在 2026 期中選舉改選，或可能由市議會指派。",
  mayorClose:"市長選舉結果尚未確定，結果出爐後會再更新。",
  raceClose:"選舉結果尚未確定，結果出爐後會再更新。",
  tally:"🎉 已有 {n} 位朋友一起來寄恭喜信囉！", sentLabel:"已寄出", progress:"已寄出 {done}／{total} 位",
  waitCall:"結果正式確定後，會再補上聯絡方式。",
  formTip:"國會議員的聯絡表單大多只收選區內選民的來信，請由住在該選區的會員寄出。",
  tplTitle:"恭喜信範本",
  tplNote:"複製後貼到聯絡表單或 email。<mark class=\"remind\"><b>記得修改 [方括號] 內的資訊！</b></mark><b>加一兩句你自己的話</b>（例如你為什麼關心台灣），辦公室比較不會把它當成罐頭信喔！",
  subjTitle:"主旨",
  letterTitle:"信件內容",
  copy:"複製範本",
  followTitle:"信寄出去了嗎？來 Instagram 找我們",
  followText:"追蹤 FAPA 北加州分會，看最新活動和北加州台美人社群的消息。",
  followBtn:"追蹤 @fapa.ncal",
  foot1:"所有選舉結果皆已確定（最後更新：2026 年 12 月 18 日）。",
  foot2:"資料來源：zip code 對照來自<a href=\"https://sdmg.senate.ca.gov/committeehome/zip-code-directory\" target=\"_blank\" rel=\"noopener\">加州參議院人口統計辦公室</a>（國會為 Prop 50 新選區）；選舉結果來自加州州務卿、各郡選務處、各市政府及美聯社、KQED、Decision Desk HQ 等媒體；民代信箱來自加州州議會、各市政府官網及加州州務卿 2026 年名冊。"
 },
 en:{
  eyebrow:"FAPA Northern California · Congratulation letters",
  title:"Congratulate the winners in your district!",
  lede:"<p>Want American elected officials to understand and support Taiwan more? Start with a warm congratulation letter! Enter your ZIP code to find the U.S. Representative, state senator, Assemblymember, and mayor elected in your district in November 2026, then click to send a letter using our template.</p><div class=\"scope\"><small>Coverage this time (FAPA Northern California):</small><ul><li>Congress: CA-9 to CA-21</li><li>State Senate: SD-4, SD-10, SD-12, SD-14, SD-16</li><li>Assembly: AD-9, AD-13 to AD-33, AD-35</li></ul><small>If you live outside this area, you are welcome to find your own representatives and send them your congratulations too!</small></div>",
  nameLabel:"Your name (fills into the letter; optional)", namePh:"e.g. Jenny Lin",
  label:"Your ZIP code",
  go:"Look up",
  hint:"A ZIP code can span several districts; percentages show the share of that ZIP code's population in each. To check a single address, use the <a href=\"https://findyourrep.legislature.ca.gov/\" target=\"_blank\" rel=\"noopener\">California Legislature lookup</a>.",
  example:"Example",
  bad:"Enter a 5-digit California ZIP code.",
  none:"That ZIP code isn't in our data. Check that it's a California ZIP code, or use the California Legislature lookup.",
  cd:"U.S. House", cdWhen:"Sworn in January 3, 2027",
  sd:"California State Senate", sdWhen:"Sworn in December 7, 2026",
  ad:"California State Assembly", adWhen:"Sworn in December 7, 2026",
  mayor:"Mayor", mayorWhen:"Matched by postal area name; confirm you live inside the city limits",
  ofZip:"of ZIP",
  isNew:"Newly elected", reElected:"Re-elected", pend:"Not yet officially declared", leadVs:"Currently leading; wait for the final result before sending. Opponent: ", pending:"Not yet called",
  form:"Open contact form", copyEmail:"Copy email", mailto:"Email", gmail:"Send with Gmail", outlook:"Send with Outlook (personal)", outlookWork:"Send with Outlook (work/school)", defaultMail:"Send with default mail app", longMail:"This letter is long and some mail apps may truncate it; consider 'Copy letter to this official' instead.", mailApp:"Send with mail app", copyLetter:"Copy letter to this official", gmailApp:"Send with Gmail app", copied:"Copied", copyManual:"Please copy manually",
  cdOut:"Outside this tool's coverage (CA-9 to CA-21 only).",
  sdOdd:"This state senate seat was not up for election this year.",
  sdOut:"This seat was on the ballot, but it is outside this tool's coverage.",
  adOut:"Outside this tool's coverage.",
  wiener:"Until January 3, write to his State Senate office.",
  after127:"The district office website switches to the new senator after the December 7 swearing-in.",
  campaignEmail:"This is a campaign email. An official email will be available after the swearing-in.",
  curOffice:"This is the email for their current office. An official email will be available after the swearing-in.",
  bothEmail:"Sends to both their current office email and campaign email. An official email will be available after the swearing-in.",
  asmNew:"An official email will be posted at assembly.ca.gov after the December 7 swearing-in. Until then, use the campaign website.",
  called:"Called", landslideNew:"Challenger leading by a wide margin", landslideRe:"Incumbent leading by a wide margin", leading:"Leading, not yet called", close:"Very close, not yet called",
  cityWeb:"City website",
  chooseQ:"Are you a FAPA member?",
  memberT:"I'm a FAPA member", memberD:"Use the FAPA Northern California letter template",
  friendT:"I'm not a FAPA member, but I care about Taiwan", friendD:"Use the general personal letter template",
  roleMember:"Using: FAPA member template", roleFriend:"Using: general template", switchRole:"Switch",
  noMayor:"The mayor was not up for election in the 2026 midterms, or may be appointed by the city council.",
  mayorClose:"The mayoral race has not been decided yet. We will update this once the result is final.",
  raceClose:"This race has not been decided yet. We will update this once the result is final.",
  tally:"🎉 {n} friends are here to send their congratulations!", sentLabel:"Sent", progress:"Sent {done} of {total}",
  waitCall:"Contact info will be added once the result is official.",
  formTip:"Most congressional contact forms only accept messages from constituents, so letters should come from members who live in the district.",
  tplTitle:"Letter template",
  tplNote:"Copy it into the contact form or email. <mark class=\"remind\"><b>Remember to edit everything in [brackets]!</b></mark> <b>Add a sentence or two in your own words</b> (for example, why you care about Taiwan), so the office won't treat it as a form letter!",
  subjTitle:"Subject line",
  letterTitle:"Letter",
  copy:"Copy template",
  followTitle:"Sent your letter? Come say hi on Instagram",
  followText:"Follow FAPA Northern California for upcoming events and news from our Taiwanese American community.",
  followBtn:"Follow @fapa.ncal",
  foot1:"All results are final (last updated December 18, 2026).",
  foot2:"Sources: ZIP code data from the <a href=\"https://sdmg.senate.ca.gov/committeehome/zip-code-directory\" target=\"_blank\" rel=\"noopener\">California Senate Office of Demographics</a> (congressional data uses the new Prop 50 districts); election results from the California Secretary of State, county election offices, city governments, AP, KQED, and Decision Desk HQ; officials' emails from the California Legislature, city government websites, and the Secretary of State's 2026 roster."
 }
};

const SUBJECTS = [
 "Congratulations from the Taiwanese American Community of [City / Region]"
];
const FRIEND_LETTER = `Dear [Elected Official],

My name is [Your Name], and I am a resident of [City].

Congratulations to you and your team on your win!

As a [Taiwanese American / friend of the Taiwanese American community], I am proud to live in a community where Taiwanese American families thrive as founders, engineers, small business owners, doctors, and engaged neighbors. Taiwan and the United States share the values of democracy, freedom, and human rights, and Taiwan is one of California's largest trading partners.

I hope you will support a strong U.S.–Taiwan relationship, and our community would love to welcome you to our events, including Taiwanese American Heritage Week every May!

Congratulations again!

Sincerely,
[Your Name]`;
const LETTER = `Dear [Elected Official],

My name is [Your Name], and I am a resident of [City]. 

First, I'd like to congratulate you and your team on your win! 

Second, I am also writing as a member of the Northern California chapter of the Formosan Association for Public Affairs (FAPA). FAPA is a 501c3 founded in 1982 to educate and advocate policymakers and the American public on issues related to Taiwan, with 44 chapters and 2,700 members across America. 

Our Vision Statement says: “We believe a free, democratic, independent, and sovereign Taiwan is essential to peace and security for the United States…we organize and educate Taiwanese American communities and everyone who shares with us the values of freedom, democracy and human rights, to advocate for policies advancing closer and official US-Taiwan relations, Taiwan’s full international participation, and the recognition of Taiwan’s statehood as Taiwan based on the right to self-determination.”

We would love to be a source of information on Taiwan issues, as well as a connection to the local Taiwanese American communities for you. Please feel free to reach out to us anytime we can be of help.

Congratulations again and we look forward to working together! 

Sincerely
[Your Name]
https://fapa.org/`;

// Explicit language URLs take precedence over previously saved preferences.
const SITE_ROOT = new URL(".", document.currentScript.src);
// Lock relative asset URLs before a language switch changes the document URL.
document.querySelector("base").href = SITE_ROOT.href;
let lang = document.documentElement.lang === "zh-TW" ? "zh" : "en";
let current = { zip: "94086", example: true };
let role = null;
// Buttons that open a way to send the letter (vs. copy buttons).
const SEND_ACTS = ["gmail", "gmail-app", "outlook", "outlook-work", "mail-app", "contact-form"];
let pendingNudge = null; // official whose send button was clicked last; nudged when the visitor comes back

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;"}[c]));
const t = (k) => T[lang][k];
const hl = (s) => esc(s).replace(/\[[^\]]*\]/g, m => `<mark>${m}</mark>`);

function applyLang() {
  renderTally();
  const meta = PAGE_META[lang];
  const publicRoot = document.querySelector('link[hreflang="en"]').href;
  const pageURL = new URL(meta.path, publicRoot).href;
  const imageURL = new URL("assets/" + meta.image, publicRoot).href;
  document.documentElement.lang = meta.lang;
  document.title = meta.title;
  document.querySelector('link[rel="canonical"]').href = pageURL;
  const tags = {
    description: meta.description, "og:title": meta.title, "og:description": meta.description,
    "og:url": pageURL, "og:site_name": meta.siteName, "og:locale": meta.locale,
    "og:locale:alternate": PAGE_META[lang === "en" ? "zh" : "en"].locale,
    "og:image": imageURL, "og:image:alt": meta.imageAlt,
    "twitter:title": meta.title, "twitter:description": meta.description,
    "twitter:image": imageURL, "twitter:image:alt": meta.imageAlt
  };
  Object.entries(tags).forEach(([key, value]) => {
    document.querySelector(`meta[property="${key}"],meta[name="${key}"]`).content = value;
  });
  // Keep the current ZIP, role, query and hash while making the URL shareable.
  // file:// previews can still switch languages without changing their URL.
  if (location.protocol === "http:" || location.protocol === "https:") {
    const url = new URL(meta.path, SITE_ROOT);
    url.search = location.search;
    url.hash = location.hash;
    history.replaceState(null, "", url.href);
  }
  document.querySelectorAll("[data-i18n]").forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll("[data-i18n-ph]").forEach(el => el.placeholder = t(el.dataset.i18nPh));
  document.querySelectorAll("[data-i18n-html]").forEach(el => el.innerHTML = t(el.dataset.i18nHtml));
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
  if (role && $("#roletext")) $("#roletext").textContent = t(role === "member" ? "roleMember" : "roleFriend");
  render();
}

async function copyText(text, btn) {
  const flash = (msg) => { const o = btn.textContent; btn.textContent = msg; setTimeout(() => btn.textContent = o, 1400); };
  try { await navigator.clipboard.writeText(text); flash(t("copied")); return; } catch (e) {}
  let ok = false;
  const ta = document.createElement("textarea");
  ta.value = text; ta.setAttribute("readonly", ""); ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
  document.body.appendChild(ta);
  try { ta.select(); ta.setSelectionRange(0, text.length); ok = document.execCommand("copy"); } catch (e) {}
  ta.remove();
  flash(t(ok ? "copied" : "copyManual"));
}

let curCity = "";
let curName = "";
const TITLE = { CA: "Representative", SD: "Senator", AD: "Assemblymember", MAYOR: "Mayor" };
function lastName(n) { return n === "Anamarie Ávila Farías" ? "Ávila Farías" : n.replace(/ (Jr\.|III|II)$/, "").split(" ").pop(); }
function salutation(kind, r) { return TITLE[kind] + (r.isNew ? "-elect " : " ") + lastName(r.n); }
function mailSubject() { return curCity ? SUBJECTS[0].replace("[City / Region]", curCity) : SUBJECTS[0]; }
function mailBody(sal) { const base = role === "friend" ? FRIEND_LETTER : LETTER; let b = sal ? base.replace("[Elected Official]", sal) : base; if (curName) b = b.split("[Your Name]").join(curName); return curCity ? b.replace("[City]", curCity) : b; }
const UA = navigator.userAgent || "";
const IS_IOS = /iPhone|iPad|iPod/i.test(UA) || (/Macintosh/.test(UA) && navigator.maxTouchPoints > 1);
const IS_MOBILE = IS_IOS || /Android|Mobile/i.test(UA);
function encRecipients(to) {
  return to.split(", ").map(a => encodeURIComponent(a.trim()).replace(/%40/g, "@")).join(",");
}
function mailtoURL(to, sal) {
  return "mailto:" + encRecipients(to) + "?subject=" + encodeURIComponent(mailSubject()) + "&body=" + encodeURIComponent(mailBody(sal));
}
function gmailAppURL(to, sal) {
  return "googlegmail:///co?to=" + encRecipients(to) + "&subject=" + encodeURIComponent(mailSubject()) + "&body=" + encodeURIComponent(mailBody(sal));
}
const MAILTO_LIMIT = 2000;
function sendButtons(to, sal) {
  const mailto = mailtoURL(to, sal);
  const note = mailto.length > MAILTO_LIMIT ? `<p class="note" style="flex-basis:100%">${esc(t("longMail"))}</p>` : "";
  if (IS_MOBILE) {
    let h = `<a class="ghost" href="${mailto}">${esc(t("mailApp"))}</a>`;
    if (IS_IOS) h += `<a class="ghost" href="${gmailAppURL(to, sal)}">${esc(t("gmailApp"))}</a>`;
    return h + note;
  }
  const ext = (u, k) => `<a class="ghost" href="${u}" target="_blank" rel="noopener">${esc(t(k))} ↗</a>`;
  return ext(gmailURL(to, sal), "gmail") + ext(outlookURL(to, sal), "outlook") + ext(outlookWorkURL(to, sal), "outlookWork") + `<a class="ghost" href="${mailto}">${esc(t("defaultMail"))}</a>` + note;
}
function gmailURL(to, sal) {
  return "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(to) + "&su=" + encodeURIComponent(mailSubject()) + "&body=" + encodeURIComponent(mailBody(sal));
}
function outlookURL(to, sal) {
  return "https://outlook.live.com/mail/0/deeplink/compose?to=" + encodeURIComponent(to) + "&subject=" + encodeURIComponent(mailSubject()) + "&body=" + encodeURIComponent(mailBody(sal));
}
function outlookWorkURL(to, sal) {
  return "https://outlook.office.com/mail/deeplink/compose?to=" + encodeURIComponent(to) + "&subject=" + encodeURIComponent(mailSubject()) + "&body=" + encodeURIComponent(mailBody(sal));
}
function copyLetterBtn(sal) {
  return `<div class="contact"><button type="button" class="${IS_MOBILE ? 'btn' : 'ghost'}" data-copyletter="${esc(sal)}">${esc(t("copyLetter"))}</button></div>`;
}
function contactHTML(r, sal) {
  let h = "";
  if (r.url) h += `<a class="btn" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(t("form"))} ↗</a>`;
  if (r.email) h += r.email.split(", ").map(e => `<span class="email">${esc(e)}</span>`).join("") + `<button type="button" class="ghost" data-copy="${esc(r.email)}">${esc(t("copyEmail"))}</button>${sendButtons(r.email, sal)}`;
  return h ? `<div class="contact">${h}</div>` : "";
}

function card(prefix, d, pct, r, outMsg) {
  const tag = `<div class="dist">${prefix}-${d}<span class="pct">${pct.toFixed(pct % 1 ? 1 : 0)}% ${esc(t("ofZip"))}</span></div>`;
  if (!r) return `<div class="card dim">${tag}<div class="body"><div class="name">${esc(outMsg)}</div></div></div>`;
  if (r.close) return `<div class="card dim">${tag}<div class="body"><div class="name">${esc(t("raceClose"))}</div></div></div>`;
  if (r.pending) return `<div class="card">${tag}<div class="body"><div class="name">${esc(r.pending)} <span class="chip pending">${esc(t("pending"))}</span></div></div></div>`;
  const chips = r.pend ? `<span class="chip pending">${esc(t("pend"))}</span>` : r.isNew ? `<span class="chip new">${esc(t("isNew"))}</span>` : r.re ? `<span class="chip re">${esc(t("reElected"))}</span>` : "";
  const vs = r.vs ? `<p class="note">${esc(t("leadVs"))}${esc(r.vs)}</p>` : "";
  const note = r.note ? `<p class="note">${esc(t(r.note))}</p>` : "";
  if (r.pend) return `<div class="card">${tag}<div class="body"><div class="name">${esc(r.n)} (${r.p}) ${chips}</div>${vs || `<p class="note">${esc(t("waitCall"))}</p>`}</div></div>`;
  return `<div class="card">${tag}<div class="body"><div class="name">${esc(r.n)} (${r.p}) ${chips}</div>${vs}${contactHTML(r, salutation(prefix, r))}${copyLetterBtn(salutation(prefix, r))}${note}</div></div>`;
}

function list(entries) {
  const nz = entries.filter(e => e[1] > 0);
  return nz.length ? nz : entries;
}

function render() {
  const out = $("#out");
  if (!current) { out.innerHTML = ""; return; }
  if (current.error) { curCity = ""; out.innerHTML = `<div class="msg" role="status">${esc(t(current.error))}</div>`; renderTemplate(); return; }
  const z = ZIP[current.zip];
  if (!z) { curCity = ""; out.innerHTML = `<div class="msg" role="status">${esc(t("none"))}</div>`; renderTemplate(); return; }
  const [city, cds, sds, ads] = z;
  curCity = city || "";
  let h = `<div style="display:flex;flex-direction:column;gap:22px">`;
  h += `<div class="place"><span class="zipno">${esc(current.zip)}</span><span class="city">${esc(city || "")}</span>${current.example ? `<span class="example">${esc(t("example"))}</span>` : ""}</div>`;

  h += `<section class="cat"><h2>${esc(t("cd"))} <small>${esc(t("cdWhen"))}</small></h2>`;
  list(cds).forEach(([d, p]) => h += card("CA", d, p, CD[d], t("cdOut")));
  if (list(cds).some(([d]) => CD[d])) h += `<p class="note">${esc(t("formTip"))}</p>`;
  h += `</section>`;

  h += `<section class="cat"><h2>${esc(t("sd"))} <small>${esc(t("sdWhen"))}</small></h2>`;
  list(sds).forEach(([d, p]) => h += card("SD", d, p, SD[d], d % 2 ? t("sdOdd") : t("sdOut")));
  h += `</section>`;

  h += `<section class="cat"><h2>${esc(t("ad"))} <small>${esc(t("adWhen"))}</small></h2>`;
  list(ads).forEach(([d, p]) => h += card("AD", d, p, AD[d], t("adOut")));
  h += `</section>`;

  const m = MAYOR[city];
  h += `<section class="cat"><h2>${esc(t("mayor"))} <small>${esc(t("mayorWhen"))}</small></h2>`;
  if (m && m.st === "close") {
    h += `<div class="card dim"><div class="dist">${esc(city)}</div><div class="body"><div class="name">${esc(t("mayorClose"))}</div></div></div>`;
  } else if (m) {
    const ok = m.st === "called" || m.st === "landslide";
    const chip = m.st === "landslide" ? `<span class="chip pending">${esc(t(m.isNew ? "landslideNew" : "landslideRe"))}</span>` : (!ok ? `<span class="chip pending">${esc(t(m.st))}</span>` : m.isNew ? `<span class="chip new">${esc(t("isNew"))}</span>` : m.re ? `<span class="chip re">${esc(t("reElected"))}</span>` : "");
    h += `<div class="card"><div class="dist">${esc(city)}</div><div class="body"><div class="name">${esc(m.n)} ${chip}</div>${!ok ? `<p class="note">${esc(t("waitCall"))}</p>` : m.email ? contactHTML({email:m.email}, salutation("MAYOR", m)) : `<div class="contact"><a class="ghost" href="${esc(m.url)}" target="_blank" rel="noopener">${esc(t("cityWeb"))} ↗</a></div>`}${ok ? copyLetterBtn(salutation("MAYOR", m)) : ""}</div></div>`;
  } else {
    h += `<div class="card dim"><div class="dist">${esc(city || "")}</div><div class="body"><div class="name">${esc(t("noMayor"))}</div></div></div>`;
  }
  h += `</section></div>`;
  out.innerHTML = h;
  decorateSent();
  renderTemplate();
}

$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = $("#zip").value.trim();
  if (!/^\d{5}$/.test(v)) { current = { error: "bad" }; render(); return; }
  current = { zip: v, example: false }; render();
});
let nameTimer = null;
$("#name").addEventListener("input", (e) => {
  clearTimeout(nameTimer);
  nameTimer = setTimeout(() => { curName = e.target.value.trim().replace(/\s+/g, " ").slice(0, 60); if (current) render(); else renderTemplate(); }, 250);
});
$("#zip").addEventListener("input", (e) => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 5); });
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => {
  lang = b.dataset.lang; applyLang();
}));
$("#out").addEventListener("click", (e) => {
  const cl = e.target.closest("[data-copyletter]"); if (cl) { copyRich(mailBody(cl.dataset.copyletter), cl); return; }
  const b = e.target.closest("[data-copy]"); if (b) copyText(b.dataset.copy, b);
});
function letterHTML(text) {
  const linked = esc(text).replace("Formosan Association for Public Affairs (FAPA)", '<a href="https://fapa.org/">Formosan Association for Public Affairs (FAPA)</a>').replace(/\nhttps:\/\/fapa\.org\/$/, '\n<a href="https://fapa.org/">https://fapa.org/</a>');
  return linked.split("\n\n").map(p => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
}
async function copyRich(text, btn) {
  const done = () => { const o = btn.textContent; btn.textContent = t("copied"); setTimeout(() => btn.textContent = o, 1400); };
  try {
    if (window.ClipboardItem) {
      const plain = text;
      await navigator.clipboard.write([new ClipboardItem({
        "text/html": new Blob([letterHTML(text)], { type: "text/html" }),
        "text/plain": new Blob([plain], { type: "text/plain" })
      })]);
      done(); return;
    }
  } catch (e) {}
  copyText(text, btn);
}
$("#copy-letter").addEventListener("click", (e) => copyRich(mailBody(""), e.currentTarget));
function renderTemplate() {
  $("#subjects").innerHTML = `<li>${hl(mailSubject())}</li>`;
  $("#letter").innerHTML = hl(mailBody(""));
}
function applyRole() {
  $("#choose").hidden = !!role;
  ["#form", "#out", "#tpl", "#rolebar"].forEach(s => $(s).hidden = !role);
  if (role) $("#roletext").textContent = t(role === "member" ? "roleMember" : "roleFriend");
  render();
}
document.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
  role = b.dataset.role; applyRole();
  $("#zip").focus();
}));
$("#switchRole").addEventListener("click", () => { role = null; applyRole(); });
applyLang();
applyRole();

/* ---- GoatCounter event tracking (button clicks only; no ZIP or personal data) ---- */
function track(path, title) {
  try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title: title || path, event: true }); } catch (_) {}
}

/* ---- Google Analytics events: ZIP × role. ZIP is sent only for valid, found lookups. ---- */
function gaEvent(name, params) {
  try { if (typeof window.gtag === "function") window.gtag("event", name, params); } catch (_) {}
}
function gaZip() {
  if (!current || current.error || !ZIP[current.zip]) return undefined;
  return current.example ? "example" : current.zip;
}
function officeOf(card) {
  const m = whoOf(card).match(/^(CA|SD|AD)-/);
  return m ? m[1] : "MAYOR";
}
function gaCardParams(card) {
  return { zip: gaZip(), role: role || "unknown", office: officeOf(card), recipient: whoOf(card) };
}
const GA_COPY_EVENTS = { "copy-email": "copy_email", "copy-letter": "copy_letter" };
function actionOf(el) {
  if (el.dataset.copyletter !== undefined) return "copy-letter";
  if (el.dataset.copy !== undefined) return "copy-email";
  const h = el.getAttribute("href") || "";
  if (h.startsWith("https://mail.google.com")) return "gmail";
  if (h.startsWith("googlegmail:")) return "gmail-app";
  if (h.startsWith("https://outlook.live.com")) return "outlook";
  if (h.startsWith("https://outlook.office.com")) return "outlook-work";
  if (h.startsWith("mailto:")) return "mail-app";
  if (h) return "contact-form";
  return null;
}
$("#out").addEventListener("click", (e) => {
  const el = e.target.closest("a, button"); if (!el) return;
  const card = el.closest(".card"); if (!card) return;
  const act = actionOf(el); if (!act) return;
  const who = whoOf(card);
  const copyEvent = GA_COPY_EVENTS[act];
  gaEvent(copyEvent || "send_click", copyEvent ? gaCardParams(card) : { ...gaCardParams(card), method: act });
  track("send/" + act + "/" + who, act + " · " + who + " · " + (role || ""));
  track("total/" + act, "All recipients · " + act);
  if (["gmail", "gmail-app", "outlook", "outlook-work", "mail-app", "contact-form"].includes(act)) {
    track("recipient/" + who, who);
    track("role/" + (role || "unknown") + "/send", "Send clicks by " + (role || "unknown"));
  }
  if (SEND_ACTS.includes(act)) pendingNudge = who;
}, true);
document.querySelectorAll(".choice").forEach(b => b.addEventListener("click", () => {
  track("role/" + b.dataset.role, "Chose: " + b.dataset.role);
  gaEvent("select_role", { role: b.dataset.role });
}));
$("#form").addEventListener("submit", () => {
  track("lookup", "ZIP lookup");
  // Runs after the lookup handler above, so `current` already holds this search.
  const result = current.error ? "invalid" : ZIP[current.zip] ? "found" : "not_found";
  gaEvent("zip_lookup", { zip: result === "found" ? current.zip : undefined, role: role || "unknown", result });
});
$("#copy-letter").addEventListener("click", () => {
  track("total/copy-template", "Copied template letter");
  gaEvent("copy_template", { role: role || "unknown" });
});
document.querySelectorAll(".lang button").forEach(b => b.addEventListener("click", () => gaEvent("lang_switch", { to: b.dataset.lang })));

/* ---- "Sent" checklist: lets people track their own progress; the first tick per official is reported ---- */
function whoOf(card) {
  const dist = (card.querySelector(".dist")?.childNodes[0]?.textContent || "").trim();
  const name = (card.querySelector(".name")?.childNodes[0]?.textContent || "").trim();
  return (dist + " " + name).trim();
}
function readFlag(key) { try { return localStorage.getItem(key) === "1"; } catch (_) { return false; } }
function writeFlag(key, on) { try { on ? localStorage.setItem(key, "1") : localStorage.removeItem(key); } catch (_) {} }
// "fapa-sent" = currently ticked; "fapa-reported" = already counted once, so un-ticking and re-ticking never double counts.
function sentKey(who) { return "fapa-sent:" + who; }
function reportedKey(who) { return "fapa-reported:" + who; }
function wasSent(who) { return readFlag(sentKey(who)); }
function wasReported(who) { return readFlag(reportedKey(who)) || wasSent(who); }
function sendCards() {
  return [...document.querySelectorAll("#out .card")].filter(card => [...card.querySelectorAll("a, button")].some(el => SEND_ACTS.includes(actionOf(el))));
}
function sentCheckHTML(checked) {
  return `<label class="sent-check"><input type="checkbox" data-sent${checked ? " checked" : ""}><span>${esc(t("sentLabel"))}</span></label>`;
}
function renderProgress() {
  const box = $("#out > div"); if (!box) return;
  const whos = [...new Set(sendCards().map(whoOf))];
  let el = $("#progress");
  if (!whos.length) { if (el) el.remove(); return; }
  if (!el) { el = document.createElement("p"); el.id = "progress"; el.className = "progress"; el.setAttribute("role", "status"); box.prepend(el); }
  const done = whos.filter(wasSent).length;
  el.hidden = done === 0; // the tick boxes explain themselves; only show a count once there is one
  el.classList.toggle("done", done === whos.length);
  el.textContent = t("progress").replace("{done}", done).replace("{total}", whos.length);
}
function decorateSent() {
  sendCards().forEach(card => {
    if (card.querySelector(".sent")) return;
    const who = whoOf(card);
    if (wasSent(who)) writeFlag(reportedKey(who), true); // ticks saved before this version were already counted
    const div = document.createElement("div");
    div.className = "sent";
    div.innerHTML = sentCheckHTML(wasSent(who));
    card.querySelector(".body").appendChild(div);
  });
  renderProgress();
}
function reportSent(card, who) {
  track("sent/" + who, "Sent · " + who);
  track("sent-total", "Letters reported sent (all)");
  track("sent-role/" + (role || "unknown"), "Letters reported sent by " + (role || "unknown"));
  gaEvent("report_sent", gaCardParams(card));
  writeFlag(reportedKey(who), true);
}
$("#out").addEventListener("change", (e) => {
  const box = e.target.closest("[data-sent]"); if (!box) return;
  const card = box.closest(".card"); const who = whoOf(card);
  if (box.checked && !wasReported(who)) reportSent(card, who);
  writeFlag(sentKey(who), box.checked);
  card.querySelector(".sent").classList.remove("nudge");
  if (pendingNudge === who) pendingNudge = null;
  renderProgress();
});
// Coming back from Gmail / a contact form: gently point at the tick box of the card they just used.
function nudgeOnReturn() {
  if (document.visibilityState !== "visible" || !pendingNudge) return;
  const who = pendingNudge; pendingNudge = null;
  if (wasSent(who)) return;
  const card = sendCards().find(c => whoOf(c) === who); if (!card) return;
  const sent = card.querySelector(".sent");
  sent.classList.remove("nudge"); void sent.offsetWidth; sent.classList.add("nudge");
  sent.scrollIntoView({ block: "nearest", behavior: "smooth" });
}
document.addEventListener("visibilitychange", nudgeOnReturn);
window.addEventListener("focus", nudgeOnReturn);

/* ---- Public tally of people who reported sending (GoatCounter public counter) ---- */
var tallyN = 0;
var SHOW_TALLY = false; // set to true to show the public "N friends" banner again
function renderTally() {
  const el = document.getElementById("tally"); if (!el) return;
  if (!SHOW_TALLY || !tallyN) { el.hidden = true; return; }
  el.textContent = t("tally").replace("{n}", tallyN.toLocaleString());
  el.hidden = false;
}
fetch("https://fapa-ncal.goatcounter.com/counter/sent-total.json")
  .then(r => r.ok ? r.json() : null)
  .then(d => { if (d && d.count) { tallyN = parseInt(String(d.count).replace(/[^\d]/g, ""), 10) || 0; renderTally(); } })
  .catch(() => {});
