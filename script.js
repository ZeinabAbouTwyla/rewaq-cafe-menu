/* ==========================================================================
   رواق — منيو المقهى
   الجافاسكريبت كله في مكان واحد، والمنيو بيتقرأ من البيانات اللي تحت دي.

   إزاي تعدّلي المنيو؟
   • تغيير اسم أو وصف أو سعر: عدّلي النص أو الرقم في القسم (٢) تحت.
   • إضافة صنف جديد: انسخي أي صنف بالكامل من { } لـ { } وحطّيه مكانه،
     وغيّري الاسم والوصف والسعر واسم الصورة.
   • تغيير صورة: حطّي الصورة في فولدر images بنفس الاسم المكتوب هنا،
     أو اكتبي اسم ملف جديد في السطر img.
   • إضافة قسم خامس: انسخي القسم كله من { id ... items } وحطّيه في آخر
     القائمة MENU، وبعدين ضيفي لينك ليه في الهيدر جوه index.html.
   • الأرقام بتظهر بالأرقام العربية تلقائيًا، فاكتبي السعر رقم عادي (45).
   ========================================================================== */

/* ===== (١) بيانات المقهى ===== */
const CAFE = {
  name: "رواق",
  latin: "REWAQ",
  currency: "ج.م",
  note: "الأسعار بالجنيه المصري.",
  /* رقم واتساب المقهى بالصيغة الدولية من غير + ولا مسافات، مثال: "201234567890".
     لو سيبتيه فاضي، زرار الواتساب مش بيظهر خالص (مفيش زرار شكله شغال ومبيعملش حاجة). */
  whatsapp: ""
};

/* ===== (٢) الأقسام والأصناف ===== */
const MENU = [
  {
    id: "hot-coffee",
    ar: "قهوة ساخنة",
    en: "Hot Coffee",
    items: [
      {
        name: "إسبريسو",
        desc: "شوت مركّز من بن محمّص غامق، بيتقدّم سخن في فنجان صغير.",
        price: 40,
        img: "espresso.jpg"
      },
      {
        name: "كابتشينو",
        desc: "إسبريسو مع حليب مبخّر ورغوة كتيفة على الوش.",
        price: 55,
        img: "cappuccino.jpg"
      },
      {
        name: "لاتيه",
        desc: "حليب سخن بيغطّي الإسبريسو، ورسمة بسيطة على الوش.",
        price: 60,
        img: "latte.jpg"
      },
      {
        name: "فلات وايت",
        desc: "حليب أقل ورغوة ناعمة، عشان طعم البن يبان أكتر.",
        price: 65,
        img: "flat-white.jpg"
      }
    ]
  },
  {
    id: "cold-coffee",
    ar: "قهوة باردة",
    en: "Cold Coffee",
    items: [
      {
        name: "آيس لاتيه",
        desc: "إسبريسو وحليب بارد على تلج، من غير سكر زيادة.",
        price: 65,
        img: "iced-latte.jpg"
      },
      {
        name: "آيس موكا بالكريمة",
        desc: "قهوة باردة بالشوكولاتة وكريمة مخفوقة فوقها.",
        price: 75,
        img: "iced-mocha.jpg"
      },
      {
        name: "كولد برو",
        desc: "بن منقوع في مية باردة لساعات، طعم أنعم وأقل حمضية.",
        price: 70,
        img: "cold-brew.jpg"
      },
      {
        name: "آيس أمريكانو",
        desc: "إسبريسو مع مية باردة وتلج، خفيف ومنعش.",
        price: 55,
        img: "iced-americano.jpg"
      }
    ]
  },
  {
    id: "desserts",
    ar: "حلويات",
    en: "Desserts",
    items: [
      {
        name: "تشيز كيك بالتوت",
        desc: "قطعة تشيز كيك باردة مع توت طازة وصوص خفيف.",
        price: 85,
        img: "cheesecake.jpg"
      },
      {
        name: "براوني شوكولاتة",
        desc: "براوني طري من جوه، بالبندق على الوش.",
        price: 60,
        img: "brownie.jpg"
      },
      {
        name: "تيراميسو",
        desc: "طبقات بسكويت مبلول بالقهوة وكريمة ماسكاربوني.",
        price: 80,
        img: "tiramisu.jpg"
      },
      {
        name: "كرواسون بالزبدة",
        desc: "كرواسون زبدة طازة، مقرمش من بره وطري من جوه.",
        price: 45,
        img: "croissant.jpg"
      }
    ]
  },
  {
    id: "other-drinks",
    ar: "مشروبات تانية",
    en: "Other Drinks",
    items: [
      {
        name: "كركديه",
        desc: "كركديه بالتلج، بيتقدّم أحمر غامق وطبيعي.",
        price: 30,
        img: "karkade.jpg"
      },
      {
        name: "شاي بالنعناع",
        desc: "شاي أسود سخن مع نعناع طازة وشوية سكر.",
        price: 25,
        img: "mint-tea.jpg"
      },
      {
        name: "شاي مثلج بالليمون",
        desc: "شاي أسود بارد مع ليمون وتلج، في كوب طويل.",
        price: 35,
        img: "iced-tea.jpg"
      },
      {
        name: "عصير مانجو",
        desc: "مانجو مخفوق تقيل وشبعان، بيتقدّم ساقع.",
        price: 50,
        img: "mango-juice.jpg"
      }
    ]
  }
];

/* ===== (٣) الرسم على الصفحة — مفيش داعي تعدّلي تحت السطر ده ===== */

const arabicNumber = new Intl.NumberFormat("ar-EG");

/* أيقونة صغيرة لكل قسم في شريط التنقّل السفلي، مربوطة بـ id القسم */
const SECTION_ICONS = {
  "hot-coffee": '<path d="M5 9h11v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"/><path d="M16 10.5h2.2a2.8 2.8 0 0 1 0 5.6H16"/><path d="M8 6.2c0-.9.9-1.2.9-2.1M11.4 6.2c0-.9.9-1.2.9-2.1"/>',
  "cold-coffee": '<path d="M8 4.5h8l-1 14.8a2 2 0 0 1-2 1.8h-2a2 2 0 0 1-2-1.8z"/><path d="M8.8 9.4h6.4"/><path d="M9.3 13.4h5.4"/>',
  "desserts": '<path d="M7.2 12.4a4.8 4.8 0 0 1 9.6 0"/><circle cx="12" cy="4.7" r="1.4"/><path d="M7.2 12.4h9.6l-1 6.1a2 2 0 0 1-2 1.7h-3.6a2 2 0 0 1-2-1.7z"/><path d="M10.3 14.6v3.5M13.7 14.6v3.5"/>',
  "other-drinks": '<path d="M8.4 8.4h7.2l-1 11.8a2 2 0 0 1-2 1.8h-1.2a2 2 0 0 1-2-1.8z"/><path d="M9.2 12.6h5.6"/><path d="M13.6 8.2 16.2 3.6"/>'
};

const menuRoot = document.getElementById("menuSections");
const navRoot = document.getElementById("sectionNav");
const tabRoot = document.getElementById("tabbar");

function iconMarkup(section) {
  const path = SECTION_ICONS[section.id] || SECTION_ICONS["hot-coffee"];
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}

function itemMarkup(item) {
  const price = arabicNumber.format(item.price);
  return `
        <article class="card">
          <div class="card__media">
            <img src="images/${item.img}" alt="${item.name}" width="1000" height="1000" loading="lazy" decoding="async">
          </div>
          <div class="card__head">
            <h3 class="card__name">${item.name}</h3>
            <p class="card__price">${price}<small>${CAFE.currency || "ج.م"}</small></p>
          </div>
          <p class="card__desc">${item.desc}</p>
        </article>`;
}

function sectionMarkup(section) {
  return `
      <section class="group" id="${section.id}" aria-labelledby="${section.id}-title">
        <header class="group__head">
          <p class="group__rule" aria-hidden="true"></p>
          <h2 class="group__title" id="${section.id}-title">${section.ar}</h2>
          <p class="group__count">${arabicNumber.format(section.items.length)} أصناف</p>
        </header>
        <div class="grid">
${section.items.map(itemMarkup).join("\n")}
        </div>
      </section>`;
}

function navLinkMarkup(section, className) {
  if (className === "tabs") {
    return `<a href="#${section.id}">${section.ar}</a>`;
  }
  return `<a href="#${section.id}">${iconMarkup(section)}<span>${section.ar}</span></a>`;
}

if (menuRoot) {
  menuRoot.innerHTML = MENU.map(sectionMarkup).join("\n");
}
if (navRoot) {
  navRoot.innerHTML = MENU.map(s => navLinkMarkup(s, "tabs")).join("\n");
}
if (tabRoot) {
  tabRoot.innerHTML = MENU.map(s => navLinkMarkup(s, "tabbar")).join("\n");
  tabRoot.style.gridTemplateColumns = `repeat(${MENU.length}, 1fr)`;
}

/* أول قسم بيكون مفعّل من أول ما الصفحة تفتح */
document.querySelectorAll('.tabs__nav a, .tabbar a').forEach((link, i) => {
  if (i === 0) { link.classList.add('is-active'); link.setAttribute('aria-current', 'true'); }
});

/* اسم المقهى بيتكتب مرة واحدة في CAFE فوق، وبيتوزّع على العنوان والشريط والفوتر */
(function syncName(){
  if (!CAFE.name) return;
  document.title = `${CAFE.name} — منيو المقهى`;
  const map = [
    [".appbar__name", CAFE.name],
    [".hero__title", CAFE.name],
    [".footer__brand strong", CAFE.name]
  ];
  map.forEach(([sel, val]) => { const el = document.querySelector(sel); if (el) el.textContent = val; });
  document.querySelectorAll('meta[property="og:title"]').forEach(m => m.setAttribute("content", `${CAFE.name} — منيو المقهى`));
})();

/* عدد الأصناف في المقدّمة + ملاحظة الأسعار */
const totalItems = MENU.reduce((sum, section) => sum + section.items.length, 0);
const countEl = document.getElementById("itemCount");
if (countEl) countEl.textContent = arabicNumber.format(totalItems);
const noteEl = document.getElementById("menuNote");
if (noteEl && CAFE.note) noteEl.textContent = CAFE.note;

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ===== ظهور الكروت مع الاسكرول ===== */
const cards = document.querySelectorAll(".card");

if (reduceMotion || !("IntersectionObserver" in window)) {
  cards.forEach(card => card.classList.add("is-in"));
} else {
  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const siblings = Array.from(card.parentElement.children);
      const index = siblings.indexOf(card) % 3;
      card.style.transitionDelay = `${index * 70}ms`;
      card.classList.add("is-in");
      reveal.unobserve(card);
    });
  }, { rootMargin: "0px 0px -6% 0px", threshold: 0.1 });
  cards.forEach(card => reveal.observe(card));
}

/* ===== تمييز القسم الظاهر في الشرايط والشريط السفلي ===== */
const navLinks = Array.from(document.querySelectorAll(".tabs__nav a, .tabbar a"));
const groups = Array.from(document.querySelectorAll(".group"));

function centerChip(link) {
  const nav = link.parentElement;
  if (!nav || nav.scrollWidth <= nav.clientWidth + 2) return;
  const left = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
  nav.scrollTo({ left: left, behavior: reduceMotion ? "auto" : "smooth" });
}

if (navLinks.length && groups.length && "IntersectionObserver" in window) {
  const setActive = (id) => {
    navLinks.forEach(link => {
      const on = link.getAttribute("href") === `#${id}`;
      if (on && !link.classList.contains("is-active") && link.parentElement.classList.contains("tabs__nav")) centerChip(link);
      link.classList.toggle("is-active", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const spy = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) setActive(entry.target.id);
    });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  groups.forEach(group => spy.observe(group));
}

/* ===== حالة التثبيت للشريط العلوي وشرايط الأقسام ===== */
const appbar = document.querySelector(".appbar");
const tabsBar = document.getElementById("tabsBar");
let ticking = false;

let lastY = window.scrollY;
let holdHeaderUntil = 0;

function updateStuck() {
  const y = window.scrollY;
  if (appbar) appbar.classList.toggle("is-stuck", y > 6);
  if (tabsBar) tabsBar.classList.toggle("is-stuck", y > 6);

  /* الشريط العلوي بيختفي وإنتي نازلة، وبيرجع أول ما تطلعي */
  const goingDown = y > lastY + 1;
  const goingUp = y < lastY - 1;
  const html = document.documentElement;
  if (y > 160 && goingDown && performance.now() > holdHeaderUntil) html.classList.add("head-hidden");
  else if (goingUp || y < 60) html.classList.remove("head-hidden");

  /* لو الهيدر اختفى والقائمة مفتوحة، القائمة بتقفل معاه */
  if (html.classList.contains("head-hidden")) {
    const panel = document.getElementById("navPanel");
    const toggle = document.getElementById("navToggle");
    if (panel && !panel.hidden) {
      panel.hidden = true;
      if (toggle) toggle.setAttribute("aria-expanded", "false");
    }
  }
  lastY = y;

  ticking = false;
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  window.requestAnimationFrame(updateStuck);
}

window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
updateStuck();

/* ===== الوضع الليلي / النهاري ===== */
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function paintToggle() {
  if (!themeToggle) return;
  const dark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "التبديل للوضع النهاري" : "التبديل للوضع الليلي");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#12100E" : "#FAF6EF");
}

if (themeToggle) {
  paintToggle();
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("rewaq-theme", next); } catch (e) {}
    paintToggle();
  });
}

/* لو الجهاز غيّر الوضع وإنتي لسه ما اخترتيش بنفسك */
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
  let saved = null;
  try { saved = localStorage.getItem("rewaq-theme"); } catch (e) {}
  if (saved) return;
  root.dataset.theme = event.matches ? "dark" : "light";
  paintToggle();
});

/* ===== تمرير ناعم للينكات الداخلية ===== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (event) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    event.preventDefault();
    document.documentElement.classList.remove("head-hidden");
    holdHeaderUntil = performance.now() + 900;
    target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", link.getAttribute("href"));
  });
});


/* ===== تمييز قسم الصفحة الظاهر في الناف بار ===== */
const pageNavLinks = Array.from(document.querySelectorAll(".appbar__nav a, .navpanel__nav a"));
const pageTargets = pageNavLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

let pageSpyHoldUntil = 0;

if (pageNavLinks.length && pageTargets.length && "IntersectionObserver" in window) {
  const setPageActive = (id) => {
    pageNavLinks.forEach(link => {
      const on = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", on);
      if (on) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };
  const pageSpy = new IntersectionObserver((entries) => {
    if (performance.now() < pageSpyHoldUntil) return;
    entries.forEach(entry => { if (entry.isIntersecting) setPageActive(entry.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
  pageTargets.forEach(target => pageSpy.observe(target));

  /* اللينك اللي اتضغط بيتفعّل فورًا، حتى لو الصفحة خلصت ومش قادرة تنزّل أكتر */
  pageNavLinks.forEach(link => {
    link.addEventListener("click", () => {
      pageSpyHoldUntil = performance.now() + 1200;
      setPageActive(link.getAttribute("href").slice(1));
    });
  });
}


/* ===== قائمة الموبايل (هامبرجر) ===== */
const navToggle = document.getElementById("navToggle");
const navPanel = document.getElementById("navPanel");

function closePanel() {
  if (!navToggle || !navPanel || navPanel.hidden) return;
  navPanel.hidden = true;
  navToggle.setAttribute("aria-expanded", "false");
  navToggle.setAttribute("aria-label", "فتح قائمة الأقسام");
}

function openPanel() {
  if (!navToggle || !navPanel) return;
  navPanel.hidden = false;
  navToggle.setAttribute("aria-expanded", "true");
  navToggle.setAttribute("aria-label", "إغلاق قائمة الأقسام");
  const first = navPanel.querySelector("a");
  if (first) first.focus({ preventScroll: true });
}

if (navToggle && navPanel) {
  navToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    if (navPanel.hidden) openPanel(); else closePanel();
  });

  /* الضغط برّه القائمة بيقفلها */
  document.addEventListener("click", (event) => {
    if (navPanel.hidden) return;
    if (navPanel.contains(event.target) || navToggle.contains(event.target)) return;
    closePanel();
  });

  /* ESC بيقفلها ويرجّع الفوكس للزرار */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || navPanel.hidden) return;
    closePanel();
    navToggle.focus({ preventScroll: true });
  });

  /* أي لينك جوه القائمة بيقفلها بعد ما يودّي مكانه */
  navPanel.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      window.setTimeout(closePanel, 120);
    });
  });
}
