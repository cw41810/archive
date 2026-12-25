const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const catHref = (c) => `list.html?c=${c.id}`;

function menu(current, allHref) {
  const all = `<li><a href="${allHref}"${current === "all" ? ' aria-current="page"' : ""}>All</a></li>`;
  return all + CATEGORIES.map((c) => c.soon
    ? `<li><span class="soon" aria-disabled="true">${c.name}<small>Soon</small></span></li>`
    : `<li><a href="${catHref(c)}"${current === c.id ? ' aria-current="page"' : ""}>${c.name}</a></li>`).join("");
}

function card(w) {
  const pic = w.thumb ? `<img src="${w.thumb}" alt="" loading="lazy">` : "";
  const body = `<div class="thumb${w.wide ? " wide" : ""}">${pic}</div><h3 class="tag">${esc(w.title)}</h3><p>${esc(w.period)}</p>`;
  return w.draft ? `<div class="card draft">${body}</div>` : `<a class="card" href="work.html?id=${w.id}">${body}</a>`;
}

function group(cat, exceptId) {
  const list = WORKS.filter((w) => w.category === cat.id && w.id !== exceptId);
  if (!list.length) return "";
  const wide = list.filter((w) => w.wide), std = list.filter((w) => !w.wide);
  const row = (items, cols) => items.length ? `<div class="row cols-${cols}">${items.map(card).join("")}</div>` : "";
  return `<section class="group"><h2>${cat.name}</h2>${row(wide, wide.length === 1 ? 1 : 2)}${row(std, std.length === 2 ? 2 : 3)}</section>`;
}

// 이미지를 3장씩 묶어 [큰 것 왼쪽] → [같은 크기 3장] → [큰 것 오른쪽] 순서로 되풀이하고, 남는 1~2장은 줄을 꽉 채워요
function shotBlocks(images) {
  const kinds = ["left", "three", "right"];
  let html = "";
  for (let i = 0; i < images.length; i += 3) {
    const part = images.slice(i, i + 3);
    const kind = part.length === 3 ? kinds[(i / 3) % 3] : part.length === 2 ? "two" : "one";
    html += `<div class="shot-row ${kind}">${part.map((s) => `<img src="${s}" alt="" loading="lazy">`).join("")}</div>`;
  }
  return html;
}

const FOOTER = `<footer><p>© 2026 採. All rights reserved.</p><p>All rights to the footage, photos, and music used in fan edits belong to their respective owners.</p></footer>`;

function nav(current, allHref) {
  const el = document.createElement("header");
  el.className = "nav";
  el.innerHTML = `<div class="wrap"><a class="logo" href="index.html" aria-label="採 메인으로"></a><nav aria-label="분야"><ul>${menu(current, allHref)}</ul></nav></div>`;
  // 내비 아래에 깔린 화면이 밝은지 어두운지에 맞춰 글자색을 바꿔요
  const hero = $(".hero");
  const update = () => {
    const under = [...document.querySelectorAll("[data-tone]")].filter((s) => s.getBoundingClientRect().top <= 40).pop();
    el.classList.toggle("dark", under?.dataset.tone === "dark");
    el.classList.toggle("moved", scrollY > 8);
    const hidden = !!hero && hero.getBoundingClientRect().bottom > 80;
    el.classList.toggle("hidden", hidden);
    el.inert = hidden;
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  addEventListener("load", update);
  new ResizeObserver(update).observe(document.body);
  update();
  document.body.prepend(el);
  setTimeout(() => el.classList.add("ready"), 100); // 처음 열릴 때는 움직임 없이
}

// 메인에서 조금 내리면 작품 목록으로, 목록 맨 위에서 조금 올리면 메인으로 한 번에 넘어가요
const JUMP_AT = 0.12; // 화면 높이의 12%만큼 움직이면 넘어가요 (숫자가 클수록 늦게)
const JUMP_MS = 700;  // 넘어가는 시간 (1000 = 1초)

function jumpToWorks() {
  const hero = $(".hero"), works = $("#works"), root = document.documentElement;
  const touch = matchMedia("(pointer: coarse)").matches, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let last = scrollY, touched = false, moving = false, lastWheel = 0;
  const go = (up) => {
    moving = true;
    if (touch) root.style.overflow = "hidden"; // 손가락으로 튕긴 스크롤을 멈춰요
    const from = scrollY, start = performance.now();
    const step = (now) => {
      const t = calm ? 1 : Math.min(Math.max((now - start) / JUMP_MS, 0), 1);
      const to = up ? 0 : works.getBoundingClientRect().top + scrollY;
      scrollTo({ top: from + (to - from) * (1 - (1 - t) ** 4), behavior: "instant" });
      if (t < 1) return requestAnimationFrame(step);
      root.style.overflow = "";
      last = scrollY;
      settle();
    };
    requestAnimationFrame(step);
  };
  // 트랙패드의 남은 관성이 끝날 때까지 잠깐 기다려요 (길어도 0.6초)
  const settle = (since = performance.now()) => {
    const now = performance.now();
    if (now - lastWheel > 80 || now - since > 600) moving = false;
    else setTimeout(() => settle(since), 40);
  };
  addEventListener("wheel", (e) => {
    touched = true;
    lastWheel = performance.now();
    if (moving && !e.ctrlKey) e.preventDefault();
  }, { passive: false });
  addEventListener("touchmove", (e) => { touched = true; if (moving && e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener("keydown", () => { touched = true; });
  addEventListener("scroll", () => {
    const y = scrollY, down = y > last, up = y < last;
    last = y;
    if (moving || !touched) return;
    const end = works.getBoundingClientRect().top + y;
    const line = Math.max(hero.offsetHeight - innerHeight, 0) + innerHeight * JUMP_AT;
    if (down && y > line && y < end - 1) go(false);
    if (up && y > 0 && y < end - innerHeight * JUMP_AT) go(true);
  }, { passive: true });
}

// 영상: 처음에는 썸네일과 재생 버튼만 보이고, 누르면 자동 자막 없이 재생돼요. 끝나면 썸네일로 돌아와요
const playCover = (w) => `<button class="play" type="button" aria-label="${esc(w.title)} 영상 재생"><img src="${w.thumb}" alt=""></button>`;

function setupPlayer(w) {
  const media = $(".media");
  const api = document.createElement("script");
  api.src = "https://www.youtube.com/iframe_api";
  document.head.append(api);
  const reset = () => { media.innerHTML = playCover(w); };
  media.addEventListener("click", (e) => {
    if (!e.target.closest(".play")) return;
    const opts = new URLSearchParams({ autoplay: 1, rel: 0, iv_load_policy: 3, playsinline: 1, enablejsapi: 1, origin: location.origin });
    media.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(w.youtube)}?${opts}" title="${esc(w.title)} 영상" allow="autoplay; fullscreen; picture-in-picture; encrypted-media" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    const frame = $("iframe", media);
    frame.focus();
    if (!window.YT?.Player) return; // 유튜브 도구를 못 불러와도 재생은 돼요
    const noCaptions = (ev) => { try { ev.target.unloadModule("captions"); } catch {} };
    new YT.Player(frame, { events: {
      onReady: noCaptions,
      onApiChange: noCaptions,
      onStateChange: (ev) => { if (ev.data === 0) reset(); else if (ev.data === 1) noCaptions(ev); },
    } });
  });
}

const page = document.body.dataset.page, q = new URLSearchParams(location.search);

if (page === "home") {
  $("#menu").innerHTML = menu("", "#works");
  $("#works").innerHTML = `<div class="wrap">${CATEGORIES.map((c) => group(c)).join("")}${FOOTER}</div>`;
  nav("all", "#works");
  jumpToWorks();
}

if (page === "list") {
  const cat = CATEGORIES.find((c) => c.id === q.get("c") && !c.soon);
  if (!cat) location.replace("index.html#works");
  else {
    document.title = `${cat.name} | 採`;
    $("#works").innerHTML = `<div class="wrap">${group(cat)}${FOOTER}</div>`;
    nav(cat.id, "index.html#works");
  }
}

if (page === "work") {
  const w = WORKS.find((x) => x.id === q.get("id") && !x.draft);
  if (!w) location.replace("index.html#works");
  else {
    document.title = `${w.title} | 採`;
    const cat = CATEGORIES.find((c) => c.id === w.category);
    const info = [["About", w.about], ["Period", w.period], ["Tool", w.tool]].filter((r) => r[1])
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
    const ratio = w.wide ? "16 / 9" : "4 / 3";
    const media = w.youtube
      ? playCover(w)
      : `<img src="${w.main || w.thumb}" alt="${esc(w.title)}">`;
    const shots = w.images ? `<div class="shots${w.wide ? " wide" : ""}">${shotBlocks(w.images)}</div>` : "";
    $("#work").innerHTML = `<div class="wrap"><h1 class="tag">${esc(w.title)}</h1><dl>${info}</dl><div class="media" style="aspect-ratio:${ratio}">${media}</div>${shots}</div>`;
    $("#works").innerHTML = `<div class="wrap">${group(cat, w.id)}${FOOTER}</div>`;
    nav(cat.id, "index.html#works");
    if (w.youtube) setupPlayer(w);
  }
}

// 목록은 자바스크립트로 그려지니, 주소에 #works가 있으면 그린 다음에 이동해요
if (location.hash === "#works") $("#works")?.scrollIntoView({ behavior: "instant" });


// 우클릭과 이미지 끌어서 저장하기를 막아요 (다시 허용하려면 아래 두 줄을 지우세요)
addEventListener("contextmenu", (e) => e.preventDefault());
addEventListener("dragstart", (e) => { if (e.target.closest?.("img, a")) e.preventDefault(); });
