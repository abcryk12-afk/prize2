const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function formatPKR(amount) {
  try {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `Rs ${amount}`;
  }
}

function toast(title, message) {
  const el = $("#toast");
  if (!el) return;
  $("#toast-title").textContent = title;
  $("#toast-message").textContent = message;
  el.style.display = "grid";
  window.clearTimeout(window.__toastTimer);
  window.__toastTimer = window.setTimeout(() => (el.style.display = "none"), 3400);
}

const demoCompetitions = [
  {
    id: "c1",
    title: "Win Smartphone Pro (Mockup)",
    subtitle: "Transparent draw • Pakistan friendly payments",
    badge: { text: "Draw today", kind: "blue" },
    sold: 78,
    total: 100,
  },
  {
    id: "c2",
    title: "Win Smartwatch (Mockup)",
    subtitle: "Instant entry • Wallet supported",
    badge: { text: "Draw tomorrow", kind: "orange" },
    sold: 45,
    total: 100,
  },
  {
    id: "c3",
    title: "Win Gaming Console (Mockup)",
    subtitle: "Limited entries • Verified winners",
    badge: { text: "Closing soon", kind: "red" },
    sold: 92,
    total: 100,
  },
  {
    id: "c4",
    title: "Win Wireless Earbuds (Mockup)",
    subtitle: "Easy entry • Clear ticket limits",
    badge: { text: "Draw tomorrow", kind: "orange" },
    sold: 33,
    total: 100,
  },
  {
    id: "c5",
    title: "Win Premium Phone Bundle (Mockup)",
    subtitle: "Public draw results • Privacy-safe",
    badge: { text: "Draw today", kind: "blue" },
    sold: 61,
    total: 100,
  },
  {
    id: "c6",
    title: "Win Smart Home Set (Mockup)",
    subtitle: "No gambling • Promotional competition",
    badge: { text: "Closing soon", kind: "red" },
    sold: 88,
    total: 100,
  },
];

function getCompetitionById(id) {
  return demoCompetitions.find((c) => c.id === id) || null;
}

function competitionCard(c) {
  const pct = Math.min(100, Math.round((c.sold / c.total) * 100));
  const badgeClass = c.badge?.kind ? `badge ${c.badge.kind}` : "badge";
  return `
    <article class="card comp-card">
      <div class="comp-media">
        <div class="mock" aria-hidden="true">
          <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="10" width="36" height="44" rx="8" fill="rgba(36,88,214,.25)"/>
            <rect x="18" y="16" width="28" height="32" rx="6" fill="rgba(255,210,58,.35)"/>
            <circle cx="32" cy="49" r="2" fill="rgba(15,23,42,.45)"/>
          </svg>
        </div>
      </div>
      <div class="comp-body">
        <div class="row">
          <h3 class="comp-title">${c.title}</h3>
          <span class="${badgeClass}"><span class="dot"></span>${c.badge?.text ?? "Live"}</span>
        </div>
        <p class="comp-sub">${c.subtitle}</p>

        <div class="price-chips" aria-label="Ticket prices">
          <span class="chip">Rs 10</span>
          <span class="chip">Rs 50</span>
          <span class="chip">Rs 100</span>
          <span class="chip">Rs 500</span>
          <span class="chip">Rs 1000</span>
        </div>

        <div style="margin-top:12px">
          <div class="progress" aria-label="Tickets sold">
            <span style="width:${pct}%"></span>
          </div>
          <div class="progress-meta">
            <span>${c.sold} sold</span>
            <span>${pct}%</span>
          </div>
        </div>

        <div class="comp-actions">
          <a class="btn btn-yellow" href="competition.html?id=${encodeURIComponent(c.id)}">Enter now</a>
        </div>
      </div>
    </article>
  `.trim();
}

function mountCompetitions() {
  const grid = $("#competitions-grid");
  if (!grid) return;
  grid.innerHTML = demoCompetitions.map(competitionCard).join("\n");
}

function setActiveNav() {
  let path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
  if (path === "competition.html") path = "index.html";
  $$(".nav a").forEach((a) => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (href === path) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
}

function mountCompetitionDetail() {
  const root = $("#competitionDetail");
  if (!root) return;

  const params = new URLSearchParams(location.search);
  const id = params.get("id") || "c1";
  const c = getCompetitionById(id) || demoCompetitions[0];

  const titleEl = $("#detailTitle");
  const subEl = $("#detailSubtitle");
  const badgeEl = $("#detailBadge");

  if (titleEl) titleEl.textContent = c.title;
  if (subEl) subEl.textContent = c.subtitle;

  if (badgeEl) {
    const kind = c.badge?.kind || "blue";
    badgeEl.className = `badge ${kind}`;
    badgeEl.innerHTML = `<span class="dot"></span>${c.badge?.text ?? "Live"}`;
  }

  const pct = Math.min(100, Math.round((c.sold / c.total) * 100));
  const progress = $("#detailProgress > span");
  if (progress) progress.style.width = `${pct}%`;

  const soldEl = $("#detailSold");
  const pctEl = $("#detailPct");
  if (soldEl) soldEl.textContent = `${c.sold} sold`;
  if (pctEl) pctEl.textContent = `${pct}%`;
}

function mobileNav() {
  const btn = $("#menuBtn");
  const panel = $("#mobileNav");
  if (!btn || !panel) return;

  btn.addEventListener("click", () => {
    const open = panel.getAttribute("data-open") === "true";
    panel.setAttribute("data-open", open ? "false" : "true");
    panel.style.display = open ? "none" : "block";
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) {
      panel.setAttribute("data-open", "false");
      panel.style.display = "none";
    }
  });
}

function bindDemoActions() {
  $$("[data-action='register']").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      toast("Registration", "Prototype UI: connect to your backend to enable sign up.");
    });
  });

  $$("[data-action='signin']").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      toast("Sign in", "Prototype UI: connect to your backend to enable login.");
    });
  });

  const addToCart = $("#addToCart");
  if (addToCart) {
    addToCart.addEventListener("click", (e) => {
      e.preventDefault();
      const qty = $("#ticketQty")?.value || "1";
      toast("Tickets added", `${qty} ticket(s) added to cart (prototype).`);
    });
  }

  const gift = $("#giftBtn");
  if (gift) {
    gift.addEventListener("click", (e) => {
      e.preventDefault();
      toast("Gift option", "Prototype UI: add recipient details in your backend flow.");
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setActiveNav();
  mobileNav();
  mountCompetitions();
  mountCompetitionDetail();
  bindDemoActions();
});
