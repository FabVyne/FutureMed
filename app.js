const STORAGE_KEY = "futuremed-scratch-state-v1";

const seedState = {
  user: null,
  page: "dashboard",
  inventoryFilter: "all",
  inventoryQuery: "",
  donationTab: "available",
  disposalTab: "pending",
  inventory: [
    {
      id: crypto.randomUUID(),
      name: "Amoxicillin 500mg",
      batch: "AMX-2026-001",
      quantity: 500,
      expiry: "2026-06-20",
      manufacturer: "PharmaCare",
      storage: "Room temperature",
      location: "Main Pharmacy"
    },
    {
      id: crypto.randomUUID(),
      name: "Paracetamol 650mg",
      batch: "PCM-2026-015",
      quantity: 1200,
      expiry: "2027-03-20",
      manufacturer: "HealthBridge Labs",
      storage: "Room temperature",
      location: "Ward Store"
    },
    {
      id: crypto.randomUUID(),
      name: "Insulin Glargine",
      batch: "INS-2026-089",
      quantity: 50,
      expiry: "2026-05-02",
      manufacturer: "BioMedica",
      storage: "Cold chain",
      location: "Fridge A"
    },
    {
      id: crypto.randomUUID(),
      name: "Metformin 500mg",
      batch: "MET-2026-022",
      quantity: 800,
      expiry: "2026-08-10",
      manufacturer: "MedSource",
      storage: "Room temperature",
      location: "Main Pharmacy"
    }
  ],
  donationRequests: [
    {
      id: crypto.randomUUID(),
      medicine: "Omeprazole 20mg",
      quantity: 200,
      status: "approved",
      date: "2026-05-15",
      reason: "Support outreach clinic stock gap"
    },
    {
      id: crypto.randomUUID(),
      medicine: "Azithromycin 500mg",
      quantity: 150,
      status: "pending",
      date: "2026-05-17",
      reason: "Emergency response package"
    }
  ],
  availableDonations: [
    {
      id: crypto.randomUUID(),
      medicine: "Paracetamol 500mg",
      batch: "PCM-2026-010",
      quantity: 500,
      expiry: "2026-08-15",
      donor: "City Hospital",
      distance: "15 km",
      verified: true
    },
    {
      id: crypto.randomUUID(),
      medicine: "Amoxicillin 250mg",
      batch: "AMX-2026-005",
      quantity: 200,
      expiry: "2026-07-20",
      donor: "Metro Clinic",
      distance: "8 km",
      verified: true
    },
    {
      id: crypto.randomUUID(),
      medicine: "Metformin 500mg",
      batch: "MET-2026-018",
      quantity: 300,
      expiry: "2026-09-10",
      donor: "Regional Hospital",
      distance: "25 km",
      verified: false
    }
  ],
  disposals: [
    {
      id: crypto.randomUUID(),
      medicine: "Insulin Glargine",
      batch: "INS-2026-089",
      quantity: 50,
      expiredDate: "2026-05-02",
      status: "pending",
      company: "",
      scheduledDate: "",
      certificate: ""
    },
    {
      id: crypto.randomUUID(),
      medicine: "Ceftriaxone 1g",
      batch: "CFT-2026-045",
      quantity: 30,
      expiredDate: "2026-04-15",
      status: "scheduled",
      company: "EcoDispose Ltd",
      scheduledDate: "2026-05-24",
      certificate: ""
    },
    {
      id: crypto.randomUUID(),
      medicine: "Amoxicillin 500mg",
      batch: "AMX-2025-012",
      quantity: 100,
      expiredDate: "2026-01-01",
      status: "completed",
      company: "GreenWaste Inc",
      scheduledDate: "2026-02-01",
      certificate: "CERT-2026-001"
    }
  ]
};

let state = loadState();

const pageMeta = {
  dashboard: ["Dashboard", "Inventory signals, redistribution flow, and compliance risks"],
  inventory: ["Inventory", "Track stock, expiry windows, storage, and batch movement"],
  donations: ["Donations", "Match surplus medicine with verified requests"],
  disposal: ["Disposal", "Schedule compliant pickup and preserve certificate trails"],
  notes: ["Improvement Notes", "Feedback-driven upgrades included in this scratch build"]
};

const improvementNotes = [
  "Replace placeholder-only authentication with a proper role-aware sign-in flow before production.",
  "Use live expiry calculations instead of hard-coded days so risk labels stay accurate over time.",
  "Persist demo changes locally to make testing less brittle while a backend is not yet connected.",
  "Add verification cues for donors, cold-chain handling, and disposal certificate status.",
  "Fix unclear/broken icon placeholders by using consistent tool icons and accessible labels.",
  "Use a desktop sidebar plus compact mobile navigation so operational screens scale better.",
  "Keep seed dates current and avoid expired demo content appearing as fresh inventory."
];

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? { ...structuredClone(seedState), ...saved } : structuredClone(seedState);
  } catch {
    return structuredClone(seedState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function setState(patch) {
  state = { ...state, ...patch };
  saveState();
  render();
}

function scrollToTop() {
  requestAnimationFrame(() => window.scrollTo(0, 0));
}

function daysUntil(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const expiry = new Date(`${dateString}T00:00:00`);
  return Math.ceil((expiry - today) / 86400000);
}

function medicineStatus(item) {
  const days = daysUntil(item.expiry);
  if (days < 0) return "expired";
  if (days <= 90) return "near";
  return "active";
}

function formatStatus(status) {
  return status.replace("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function icon(name, size = 18) {
  return `<i data-lucide="${name}" style="width:${size}px;height:${size}px"></i>`;
}

function render() {
  document.getElementById("app").innerHTML = state.user ? renderApp() : renderAuth();
  bindEvents();
  if (window.lucide) lucide.createIcons();
}

function renderAuth() {
  return `
    <main class="auth-shell">
      <section class="auth-hero">
        <div class="brand-row">
          <span class="brand-mark">F</span>
          <strong>FutureMed</strong>
        </div>
        <div class="auth-title">
          <h1>Pharmaceutical Management Platform</h1>
          <p>Manage short-dated stock, redistribution requests, and compliant disposal from one focused workspace.</p>
        </div>
        <div class="auth-metrics">
          <div class="glass-stat"><strong>1,247</strong><span>tracked medicines</span></div>
          <div class="glass-stat"><strong>89</strong><span>expiry actions</span></div>
          <div class="glass-stat"><strong>156</strong><span>redistributed items</span></div>
        </div>
      </section>
      <section class="auth-panel">
        <div class="auth-card">
          <span class="eyebrow">Secure workspace</span>
          <h2 id="auth-title">Welcome back</h2>
          <p id="auth-copy">Use any email and password to enter the demo workspace.</p>
          <div class="error" id="auth-error"></div>
          <form class="form-stack" id="auth-form">
            <div id="signup-fields" style="display:none" class="form-stack">
              <label>Organization name<input name="name" placeholder="e.g. Regional Hospital" /></label>
              <label>Role
                <select name="role">
                  <option value="Hospital / Clinic">Hospital / Clinic</option>
                  <option value="NGO">NGO</option>
                  <option value="Distributor">Distributor</option>
                  <option value="Disposal Company">Disposal Company</option>
                </select>
              </label>
              <label>License number<input name="license" placeholder="e.g. MED-2026-1042" /></label>
            </div>
            <label>Email<input type="email" name="email" placeholder="you@example.org" /></label>
            <label>Password<input type="password" name="password" placeholder="Enter password" /></label>
            <button class="button primary full" type="submit">${icon("log-in")}<span id="auth-submit">Sign in</span></button>
          </form>
          <button class="button ghost full" id="toggle-auth">Create a new organization account</button>
        </div>
      </section>
    </main>
  `;
}

function renderApp() {
  const [title, subtitle] = pageMeta[state.page];
  return `
    <div class="app-shell">
      <header class="app-header">
        <div class="brand-row">
          <span class="brand-mark">F</span>
          <strong>FutureMed</strong>
        </div>
        <button class="logout-button" id="logout">Logout</button>
      </header>
      <section class="workspace">
        ${state.page === "dashboard" ? "" : `<header class="topbar"><div><h1>${title}</h1><p>${subtitle}</p></div><span class="role-chip">${state.user.name}</span></header>`}
        <main class="content">${renderPage()}</main>
        ${renderNav("bottom-nav")}
      </section>
    </div>
  `;
}

function renderNav(className) {
  const items = [
    ["dashboard", "Home", "home"],
    ["inventory", "Inventory", "package"],
    ["donations", "Donations", "handshake"],
    ["disposal", "Disposal", "recycle"]
  ];
  return `<nav class="${className}">
    ${items
      .map(
        ([id, label, iconName]) => `
          <button class="nav-button ${state.page === id ? "active" : ""}" data-page="${id}" title="${label}">
            ${icon(iconName)}<span>${label}</span>
          </button>
        `
      )
      .join("")}
  </nav>`;
}

function renderPage() {
  if (state.page === "inventory") return renderInventory();
  if (state.page === "donations") return renderDonations();
  if (state.page === "disposal") return renderDisposal();
  if (state.page === "notes") return renderNotes();
  return renderDashboard();
}

function renderDashboard() {
  const alerts = buildAlerts();

  return `
    <section class="section dashboard-template">
      <div class="panel hero-panel">
        <div>
          <h2>Welcome back!</h2>
          <p class="hero-user">${state.user.name || "User"}</p>
          <p>Here's your medicine management overview</p>
        </div>
      </div>
      <div class="stats-grid">
        ${kpi(1247, "Total Medicines", "stat-blue")}
        ${kpi(89, "Near Expiry", "stat-orange")}
        ${kpi(156, "Donated", "stat-green")}
        ${kpi(43, "Disposed", "stat-red")}
      </div>
      <div class="panel quick-panel">
        <h3>Quick Actions</h3>
        <div class="quick-actions">
          ${quickAction("plus", "Add Medicine", "green", "data-modal=\"medicine\"")}
          ${quickAction("scan-barcode", "Scan Barcode", "blue", "data-modal=\"scan\"")}
          ${quickAction("handshake", "Request Donation", "purple", "data-page=\"donations\"")}
          ${quickAction("trash-2", "Schedule Disposal", "red", "data-page=\"disposal\"")}
        </div>
      </div>
      <div class="grid-two">
        <div class="panel panel-pad">
          <div class="toolbar"><h3>Recent Alerts</h3><button class="button secondary" data-page="inventory">${icon("arrow-right")}Inventory</button></div>
          <div class="cards-list">${alerts.map(renderAlert).join("") || `<div class="empty-state">No active risk alerts.</div>`}</div>
        </div>
        <div class="panel panel-pad">
          <h3>Improvement Notes</h3>
          <p style="color:var(--muted)">Open the notes page for the feedback items already added to this build.</p>
          <button class="button secondary full" data-page="notes">${icon("clipboard-list")}Review notes</button>
        </div>
      </div>
    </section>
  `;
}

function kpi(value, caption, tone, iconName) {
  if (iconName) {
    return `<div class="panel kpi">
      <span class="icon-wrap">${icon(iconName)}</span>
      <strong>${caption}</strong>
      <span>${tone}</span>
    </div>`;
  }

  return `<div class="panel kpi ${tone}">
    <strong>${value}</strong>
    <span>${caption}</span>
  </div>`;
}

function quickAction(iconName, label, tone, attrs) {
  return `<button class="quick-action" ${attrs} aria-label="${label}">
    <span class="action-bubble ${tone}">${icon(iconName, 26)}</span>
    <span>${label}</span>
  </button>`;
}

function buildAlerts() {
  const inventoryAlerts = state.inventory
    .map((item) => ({ ...item, days: daysUntil(item.expiry), status: medicineStatus(item) }))
    .filter((item) => item.status !== "active")
    .sort((a, b) => a.days - b.days)
    .slice(0, 4);
  const pendingDisposals = state.disposals
    .filter((item) => item.status === "pending")
    .map((item) => ({ name: item.medicine, batch: item.batch, days: -1, status: "disposal" }));
  return [...inventoryAlerts, ...pendingDisposals].slice(0, 5);
}

function renderAlert(alert) {
  const isDisposal = alert.status === "disposal";
  const tone = isDisposal || alert.days < 0 ? "expired" : "near";
  const message = isDisposal
    ? "Expired stock is waiting for disposal scheduling"
    : alert.days < 0
      ? `Expired ${Math.abs(alert.days)} day(s) ago`
      : `${alert.days} day(s) to expiry`;
  return `<div class="alert-row">
    <div class="row-main">
      <div>
        <strong>${alert.name}</strong>
        <div class="meta-line"><span>Batch ${alert.batch}</span><span>${message}</span></div>
      </div>
      <span class="pill ${tone}">${isDisposal ? "Disposal" : formatStatus(tone)}</span>
    </div>
  </div>`;
}

function renderInventory() {
  const filtered = state.inventory
    .filter((item) => {
      const status = medicineStatus(item);
      const query = state.inventoryQuery.trim().toLowerCase();
      const matchesQuery = !query || `${item.name} ${item.batch} ${item.manufacturer} ${item.location}`.toLowerCase().includes(query);
      const matchesStatus = state.inventoryFilter === "all" || state.inventoryFilter === status;
      return matchesQuery && matchesStatus;
    })
    .sort((a, b) => daysUntil(a.expiry) - daysUntil(b.expiry));

  return `
    <section class="section">
      <div class="toolbar">
        <div class="toolbar-fields">
          <input id="inventory-query" placeholder="Search medicine, batch, manufacturer, location" value="${state.inventoryQuery}" />
          <select id="inventory-filter">
            <option value="all" ${state.inventoryFilter === "all" ? "selected" : ""}>All statuses</option>
            <option value="active" ${state.inventoryFilter === "active" ? "selected" : ""}>Active</option>
            <option value="near" ${state.inventoryFilter === "near" ? "selected" : ""}>Near expiry</option>
            <option value="expired" ${state.inventoryFilter === "expired" ? "selected" : ""}>Expired</option>
          </select>
        </div>
        <button class="button primary" data-modal="medicine">${icon("plus")}Add medicine</button>
      </div>
      <div class="cards-list">
        ${filtered.map(renderMedicine).join("") || `<div class="panel empty-state">No medicines match the current filters.</div>`}
      </div>
    </section>
  `;
}

function renderMedicine(item) {
  const status = medicineStatus(item);
  const days = daysUntil(item.expiry);
  const expiryText = days < 0 ? `${Math.abs(days)} days expired` : `${days} days left`;
  return `<article class="medicine-row">
    <div class="row-main">
      <div>
        <h3>${item.name}</h3>
        <div class="meta-line">
          <span>Batch ${item.batch}</span>
          <span>Qty ${item.quantity}</span>
          <span>${item.storage}</span>
          <span>${item.location}</span>
        </div>
      </div>
      <span class="pill ${status}">${formatStatus(status)}</span>
    </div>
    <div class="meta-line">
      <span>Expires ${item.expiry}</span>
      <span>${expiryText}</span>
      <span>${item.manufacturer}</span>
    </div>
    <div class="row-actions">
      <button class="button secondary" data-donate="${item.id}">${icon("hand-heart")}Offer donation</button>
      <button class="button secondary" data-dispose="${item.id}">${icon("shield-check")}Send to disposal</button>
      <button class="button secondary" data-remove="${item.id}">${icon("trash-2")}Remove</button>
    </div>
  </article>`;
}

function renderDonations() {
  return `
    <section class="section">
      <div class="tabs">
        <button class="${state.donationTab === "available" ? "active" : ""}" data-donation-tab="available">Available</button>
        <button class="${state.donationTab === "requests" ? "active" : ""}" data-donation-tab="requests">My requests</button>
      </div>
      <div class="cards-list">
        ${
          state.donationTab === "available"
            ? state.availableDonations.map(renderAvailableDonation).join("")
            : state.donationRequests.map(renderDonationRequest).join("")
        }
      </div>
    </section>
  `;
}

function renderAvailableDonation(item) {
  return `<article class="request-row">
    <div class="row-main">
      <div>
        <h3>${item.medicine}</h3>
        <div class="meta-line">
          <span>Batch ${item.batch}</span>
          <span>Qty ${item.quantity}</span>
          <span>Expires ${item.expiry}</span>
        </div>
      </div>
      <span class="pill ${item.verified ? "active" : "pending"}">${item.verified ? "Verified donor" : "Needs review"}</span>
    </div>
    <div class="meta-line"><span>${item.donor}</span><span>${item.distance}</span></div>
    <button class="button primary" data-request-donation="${item.id}">${icon("send")}Request donation</button>
  </article>`;
}

function renderDonationRequest(item) {
  return `<article class="request-row">
    <div class="row-main">
      <div>
        <h3>${item.medicine}</h3>
        <div class="meta-line"><span>Qty ${item.quantity}</span><span>Requested ${item.date}</span></div>
      </div>
      <span class="pill ${item.status}">${formatStatus(item.status)}</span>
    </div>
    <p style="margin:0;color:var(--muted)">${item.reason}</p>
  </article>`;
}

function renderDisposal() {
  const items = state.disposals.filter((item) => item.status === state.disposalTab);
  return `
    <section class="section">
      <div class="kpi-grid">
        ${kpi("Pending", state.disposals.filter((item) => item.status === "pending").length, "Pending pickup", "alert-triangle")}
        ${kpi("Scheduled", state.disposals.filter((item) => item.status === "scheduled").length, "Scheduled", "truck")}
        ${kpi("Completed", state.disposals.filter((item) => item.status === "completed").length, "Completed", "badge-check")}
        ${kpi("Certificates", state.disposals.filter((item) => item.certificate).length, "Certificates", "file-check")}
      </div>
      <div class="tabs">
        <button class="${state.disposalTab === "pending" ? "active" : ""}" data-disposal-tab="pending">Pending</button>
        <button class="${state.disposalTab === "scheduled" ? "active" : ""}" data-disposal-tab="scheduled">Scheduled</button>
        <button class="${state.disposalTab === "completed" ? "active" : ""}" data-disposal-tab="completed">Completed</button>
      </div>
      <div class="cards-list">${items.map(renderDisposalItem).join("") || `<div class="panel empty-state">No ${state.disposalTab} disposal records.</div>`}</div>
    </section>
  `;
}

function renderDisposalItem(item) {
  return `<article class="request-row">
    <div class="row-main">
      <div>
        <h3>${item.medicine}</h3>
        <div class="meta-line">
          <span>Batch ${item.batch}</span>
          <span>Qty ${item.quantity}</span>
          <span>Expired ${item.expiredDate}</span>
        </div>
      </div>
      <span class="pill ${item.status}">${formatStatus(item.status)}</span>
    </div>
    <div class="meta-line">
      ${item.company ? `<span>${item.company}</span>` : ""}
      ${item.scheduledDate ? `<span>Pickup ${item.scheduledDate}</span>` : ""}
      ${item.certificate ? `<span>Certificate ${item.certificate}</span>` : ""}
    </div>
    ${
      item.status === "pending"
        ? `<button class="button danger" data-schedule-disposal="${item.id}">${icon("truck")}Schedule pickup</button>`
        : item.status === "scheduled"
          ? `<button class="button primary" data-complete-disposal="${item.id}">${icon("file-check")}Mark complete</button>`
          : `<button class="button secondary">${icon("download")}Download certificate</button>`
    }
  </article>`;
}

function renderNotes() {
  return `
    <section class="section">
      <div class="panel panel-pad">
        <h2>Scratch-build improvement notes</h2>
        <p style="color:var(--muted)">These notes capture the issues addressed or queued while rebuilding the live FutureMed prototype.</p>
      </div>
      <div class="notes-list">
        ${improvementNotes.map((note) => `<div class="note-item">${note}</div>`).join("")}
      </div>
    </section>
  `;
}

function openModal(type, payload = {}) {
  const wrapper = document.createElement("div");
  wrapper.className = "modal-backdrop";
  wrapper.innerHTML = type === "medicine" ? medicineModal() : type === "scan" ? scanModal() : scheduleModal(payload.id);
  document.body.appendChild(wrapper);
  bindModalEvents();
  if (window.lucide) lucide.createIcons();
}

function medicineModal() {
  return `<div class="modal">
    <div class="modal-head"><h3>Add medicine</h3><button class="close-button" data-close-modal>${icon("x")}</button></div>
    <form class="modal-body form-stack" id="medicine-form">
      <label>Medicine name<input name="name" required placeholder="e.g. Ceftriaxone 1g" /></label>
      <div class="form-grid two">
        <label>Batch number<input name="batch" required placeholder="CFT-2026-045" /></label>
        <label>Quantity<input name="quantity" required type="number" min="1" placeholder="0" /></label>
      </div>
      <div class="form-grid two">
        <label>Expiry date<input name="expiry" required type="date" /></label>
        <label>Storage
          <select name="storage">
            <option>Room temperature</option>
            <option>Cold chain</option>
            <option>Frozen</option>
            <option>Controlled drug safe</option>
          </select>
        </label>
      </div>
      <label>Manufacturer<input name="manufacturer" placeholder="Manufacturer name" /></label>
      <label>Location<input name="location" placeholder="Main Pharmacy" /></label>
      <button class="button primary full" type="submit">${icon("save")}Save medicine</button>
    </form>
  </div>`;
}

function scanModal() {
  return `<div class="modal">
    <div class="modal-head"><h3>Scan barcode</h3><button class="close-button" data-close-modal>${icon("x")}</button></div>
    <div class="modal-body form-stack">
      <div class="scan-frame">${icon("scan-barcode", 56)}</div>
      <p style="color:var(--muted);margin:0">Camera scanning is ready as a front-end placeholder. Connect it to a barcode library or device camera API when backend validation is available.</p>
      <button class="button primary full" data-close-modal>${icon("check")}Got it</button>
    </div>
  </div>`;
}

function scheduleModal(id) {
  const item = state.disposals.find((entry) => entry.id === id);
  return `<div class="modal">
    <div class="modal-head"><h3>Schedule disposal</h3><button class="close-button" data-close-modal>${icon("x")}</button></div>
    <form class="modal-body form-stack" id="schedule-form" data-id="${id}">
      <div class="panel panel-pad" style="box-shadow:none;background:#f8fbfa">
        <strong>${item.medicine}</strong>
        <div class="meta-line"><span>Batch ${item.batch}</span><span>Qty ${item.quantity}</span><span>Expired ${item.expiredDate}</span></div>
      </div>
      <label>Disposal company
        <select name="company" required>
          <option value="">Select company</option>
          <option>EcoDispose Ltd</option>
          <option>GreenWaste Inc</option>
          <option>SafePharm Disposal</option>
        </select>
      </label>
      <label>Preferred pickup date<input name="scheduledDate" type="date" required /></label>
      <label>Special instructions<textarea name="instructions" placeholder="Cold-chain, controlled medicine, or collection notes"></textarea></label>
      <button class="button danger full" type="submit">${icon("truck")}Schedule pickup</button>
    </form>
  </div>`;
}

function closeModal() {
  document.querySelector(".modal-backdrop")?.remove();
}

function bindModalEvents() {
  document.querySelectorAll("[data-close-modal]").forEach((button) => button.addEventListener("click", closeModal));
  document.querySelector(".modal-backdrop")?.addEventListener("click", (event) => {
    if (event.target.classList.contains("modal-backdrop")) closeModal();
  });

  document.getElementById("medicine-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.inventory.push({
      id: crypto.randomUUID(),
      name: form.get("name"),
      batch: form.get("batch"),
      quantity: Number(form.get("quantity")),
      expiry: form.get("expiry"),
      storage: form.get("storage"),
      manufacturer: form.get("manufacturer") || "Not provided",
      location: form.get("location") || "Unassigned"
    });
    saveState();
    closeModal();
    render();
  });

  document.getElementById("schedule-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    state.disposals = state.disposals.map((item) =>
      item.id === event.currentTarget.dataset.id
        ? { ...item, status: "scheduled", company: form.get("company"), scheduledDate: form.get("scheduledDate") }
        : item
    );
    saveState();
    closeModal();
    render();
  });
}

function bindEvents() {
  document.querySelectorAll("[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      setState({ page: button.dataset.page });
      scrollToTop();
    });
  });

  document.getElementById("logout")?.addEventListener("click", () => {
    setState({ user: null, page: "dashboard" });
    scrollToTop();
  });
  document.getElementById("reset-demo")?.addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = structuredClone(seedState);
    render();
  });

  bindAuth();
  bindInventory();
  bindDonations();
  bindDisposal();

  document.querySelectorAll("[data-modal]").forEach((button) => {
    button.addEventListener("click", () => openModal(button.dataset.modal));
  });

  bindModalEvents();
}

function bindAuth() {
  const toggle = document.getElementById("toggle-auth");
  if (!toggle) return;
  let signup = false;
  toggle.addEventListener("click", () => {
    signup = !signup;
    document.getElementById("signup-fields").style.display = signup ? "grid" : "none";
    document.getElementById("auth-title").textContent = signup ? "Create account" : "Welcome back";
    document.getElementById("auth-copy").textContent = signup
      ? "Register a demo organization workspace."
      : "Use any email and password to enter the demo workspace.";
    document.getElementById("auth-submit").textContent = signup ? "Create account" : "Sign in";
    toggle.textContent = signup ? "Already have an account? Sign in" : "Create a new organization account";
  });

  document.getElementById("auth-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const error = document.getElementById("auth-error");
    if (!form.get("email") || !form.get("password") || (signup && (!form.get("name") || !form.get("license")))) {
      error.textContent = "Please fill in all required fields.";
      error.style.display = "block";
      return;
    }
    setState({
      user: {
        email: form.get("email"),
        name: signup ? form.get("name") : "Regional Hospital",
        role: signup ? form.get("role") : "Hospital / Clinic",
        license: signup ? form.get("license") : "MED-DEMO"
      }
    });
    scrollToTop();
  });
}

function bindInventory() {
  document.getElementById("inventory-query")?.addEventListener("input", (event) => {
    state.inventoryQuery = event.target.value;
    saveState();
    render();
  });
  document.getElementById("inventory-filter")?.addEventListener("change", (event) => {
    setState({ inventoryFilter: event.target.value });
  });
  document.querySelectorAll("[data-remove]").forEach((button) => {
    button.addEventListener("click", () => {
      state.inventory = state.inventory.filter((item) => item.id !== button.dataset.remove);
      saveState();
      render();
    });
  });
  document.querySelectorAll("[data-donate]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = state.inventory.find((entry) => entry.id === button.dataset.donate);
      state.availableDonations.unshift({
        id: crypto.randomUUID(),
        medicine: item.name,
        batch: item.batch,
        quantity: Math.min(item.quantity, 100),
        expiry: item.expiry,
        donor: state.user.name,
        distance: "0 km",
        verified: true
      });
      setState({ page: "donations", donationTab: "available" });
    });
  });
  document.querySelectorAll("[data-dispose]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = state.inventory.find((entry) => entry.id === button.dataset.dispose);
      state.disposals.unshift({
        id: crypto.randomUUID(),
        medicine: item.name,
        batch: item.batch,
        quantity: item.quantity,
        expiredDate: item.expiry,
        status: "pending",
        company: "",
        scheduledDate: "",
        certificate: ""
      });
      setState({ page: "disposal", disposalTab: "pending" });
    });
  });
}

function bindDonations() {
  document.querySelectorAll("[data-donation-tab]").forEach((button) => {
    button.addEventListener("click", () => setState({ donationTab: button.dataset.donationTab }));
  });
  document.querySelectorAll("[data-request-donation]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = state.availableDonations.find((entry) => entry.id === button.dataset.requestDonation);
      state.donationRequests.unshift({
        id: crypto.randomUUID(),
        medicine: item.medicine,
        quantity: Math.min(item.quantity, 100),
        status: "pending",
        date: new Date().toISOString().slice(0, 10),
        reason: `Requested from ${item.donor}`
      });
      setState({ donationTab: "requests" });
    });
  });
}

function bindDisposal() {
  document.querySelectorAll("[data-disposal-tab]").forEach((button) => {
    button.addEventListener("click", () => setState({ disposalTab: button.dataset.disposalTab }));
  });
  document.querySelectorAll("[data-schedule-disposal]").forEach((button) => {
    button.addEventListener("click", () => openModal("schedule", { id: button.dataset.scheduleDisposal }));
  });
  document.querySelectorAll("[data-complete-disposal]").forEach((button) => {
    button.addEventListener("click", () => {
      state.disposals = state.disposals.map((item) =>
        item.id === button.dataset.completeDisposal
          ? { ...item, status: "completed", certificate: `CERT-${new Date().getFullYear()}-${String(Math.ceil(Math.random() * 999)).padStart(3, "0")}` }
          : item
      );
      saveState();
      render();
    });
  });
}

render();
