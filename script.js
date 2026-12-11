/* ===== Garden Route Explorer – JavaScript ===== */
"use strict";

/* ---------- Data ---------- */
const DESTINATIONS = [
    { id: "knysna", name: "Knysna Lagoon & Heads", town: "Knysna", type: "coast", icon: "⛵", price: 650, rating: 4.8,
      duration: "Half day", summary: "Sail the lagoon at sunset, then stand on the dramatic sandstone Heads.",
      highlights: ["Sunset lagoon cruise", "Featherbed Nature Reserve", "Fresh oysters at the Waterfront"] },
    { id: "tsitsikamma", name: "Tsitsikamma Storms River", town: "Storms River", type: "forest", icon: "🌉", price: 890, rating: 4.9,
      duration: "Full day", summary: "Cross the famous suspension bridge where the river meets the Indian Ocean.",
      highlights: ["Storms River Mouth suspension bridge", "Canopy tour through ancient yellowwoods", "Kayak and lilo the gorge"] },
    { id: "oudtshoorn", name: "Cango Caves & Ostrich Farms", town: "Oudtshoorn", type: "mountain", icon: "🦤", price: 720, rating: 4.6,
      duration: "Full day", summary: "Explore limestone caverns and meet the ostriches of the Little Karoo.",
      highlights: ["Guided Cango Caves heritage tour", "Ostrich farm visit", "Swartberg Pass viewpoint"] },
    { id: "plett", name: "Plettenberg Bay Beaches", town: "Plettenberg Bay", type: "coast", icon: "🐬", price: 980, rating: 4.7,
      duration: "Half day", summary: "Golden beaches and an ocean safari to watch dolphins and whales.",
      highlights: ["Marine ocean safari", "Robberg Peninsula hike", "Seal colony viewing"] },
    { id: "wilderness", name: "Wilderness Lakes", town: "Wilderness", type: "forest", icon: "🛶", price: 450, rating: 4.5,
      duration: "Half day", summary: "Paddle the Touws River to a hidden forest waterfall.",
      highlights: ["Canoe trip on the Touws River", "Giant Kingfisher Trail", "Map of Africa viewpoint"] },
    { id: "george", name: "George & Outeniqua Pass", town: "George", type: "town", icon: "🚂", price: 380, rating: 4.3,
      duration: "Half day", summary: "Garden Route gateway town with a historic railway and mountain pass.",
      highlights: ["Outeniqua Transport Museum", "Botanical garden walk", "Craft beer and coffee spots"] },
    { id: "mossel-bay", name: "Mossel Bay Point", town: "Mossel Bay", type: "town", icon: "🏛️", price: 420, rating: 4.4,
      duration: "Half day", summary: "Discover maritime history and the cave where early humans lived.",
      highlights: ["Dias Museum & caravel replica", "Pinnacle Point caves", "St Blaize Trail coastal walk"] },
    { id: "nature-valley", name: "Nature's Valley", town: "Nature's Valley", type: "forest", icon: "🌿", price: 520, rating: 4.7,
      duration: "Full day", summary: "A quiet village where the forest runs right down to the beach.",
      highlights: ["Salt River mouth swim", "Kalanderkloof forest trail", "Picnic on an empty beach"] },
    { id: "swartberg", name: "Swartberg Pass Drive", town: "Prince Albert", type: "mountain", icon: "⛰️", price: 760, rating: 4.8,
      duration: "Full day", summary: "A dramatic gravel pass through folded mountains, built in the 1880s.",
      highlights: ["Guided 4x4 pass drive", "Lunch in Prince Albert", "Photography stops"] }
];

const TYPE_LABELS = { coast: "Coast", forest: "Forest", mountain: "Mountains", town: "Towns" };
const TYPE_ART = { coast: "art-coast", forest: "art-forest", mountain: "art-mountain", town: "art-town" };

const SEASONS = {
    summer: { months: "December – February", weather: "Warm, 20–28 °C", tip: "Beach days, lagoon cruises and busy holiday towns. Book early!" },
    autumn: { months: "March – May", weather: "Mild, 16–24 °C", tip: "Calm seas and fewer crowds – great for hiking and kayaking." },
    winter: { months: "June – August", weather: "Cool, 8–19 °C", tip: "Whale-watching season in Plett and Mossel Bay, plus cosy fireside evenings." },
    spring: { months: "September – November", weather: "Fresh, 14–23 °C", tip: "Wildflowers, baby whales and perfect forest walking weather." }
};

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const rand = (n) => "R" + n.toLocaleString("en-ZA");

function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
}

function showToast(message) {
    let toast = $(".toast");
    if (!toast) {
        toast = el("div", "toast");
        toast.setAttribute("role", "status");
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

/* ---------- Navigation ---------- */
function initNav() {
    const toggle = $(".menu-toggle");
    const links = $(".nav-links");
    if (!toggle || !links) return;
    toggle.addEventListener("click", () => {
        const open = links.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
    });
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
    const items = $$(".reveal");
    if (!("IntersectionObserver" in window)) { items.forEach(i => i.classList.add("visible")); return; }
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    items.forEach(i => io.observe(i));
}

/* ---------- Animated counters ---------- */
function initCounters() {
    const counters = $$("[data-count]");
    if (!counters.length) return;
    const run = (node) => {
        const target = Number(node.dataset.count);
        const suffix = node.dataset.suffix || "";
        const start = performance.now();
        const step = (now) => {
            const p = Math.min((now - start) / 1400, 1);
            node.textContent = Math.round(target * p).toLocaleString("en-ZA") + suffix;
            if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    };
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    });
    counters.forEach(c => io.observe(c));
}

/* ---------- Destination cards ---------- */
function buildCard(d) {
    const card = el("article", "card reveal visible");
    const art = el("div", "card-art " + TYPE_ART[d.type], d.icon);
    art.setAttribute("aria-hidden", "true");
    art.appendChild(el("span", "card-tag", TYPE_LABELS[d.type]));
    const body = el("div", "card-body");
    body.appendChild(el("h3", "", d.name));
    body.appendChild(el("div", "card-meta", "📍 " + d.town + " · ⏱ " + d.duration));
    body.appendChild(el("p", "", d.summary));
    const foot = el("div", "card-foot");
    const priceWrap = el("div");
    priceWrap.appendChild(el("span", "price", "From " + rand(d.price)));
    priceWrap.appendChild(el("div", "rating", "★ " + d.rating.toFixed(1)));
    const btn = el("button", "btn btn-outline", "View details");
    btn.type = "button";
    btn.addEventListener("click", () => openModal(d));
    foot.append(priceWrap, btn);
    body.appendChild(foot);
    card.append(art, body);
    return card;
}

function initFeatured() {
    const wrap = $("#featured-destinations");
    if (!wrap) return;
    [...DESTINATIONS].sort((a, b) => b.rating - a.rating).slice(0, 3).forEach(d => wrap.appendChild(buildCard(d)));
}

function initDestinations() {
    const grid = $("#destination-grid");
    if (!grid) return;
    const search = $("#search");
    const sort = $("#sort");
    const count = $("#results-count");
    let activeType = "all";

    const params = new URLSearchParams(window.location.search);
    if (params.get("type") && TYPE_LABELS[params.get("type")]) activeType = params.get("type");

    function render() {
        const q = search.value.trim().toLowerCase();
        let list = DESTINATIONS.filter(d =>
            (activeType === "all" || d.type === activeType) &&
            (d.name + " " + d.town + " " + d.summary).toLowerCase().includes(q));
        const s = sort.value;
        if (s === "price-asc") list.sort((a, b) => a.price - b.price);
        if (s === "price-desc") list.sort((a, b) => b.price - a.price);
        if (s === "rating") list.sort((a, b) => b.rating - a.rating);
        if (s === "name") list.sort((a, b) => a.name.localeCompare(b.name));

        grid.replaceChildren();
        if (!list.length) {
            grid.appendChild(el("p", "empty", "No destinations match your search. Try another word or filter."));
        } else {
            list.forEach(d => grid.appendChild(buildCard(d)));
        }
        count.textContent = "Showing " + list.length + " of " + DESTINATIONS.length + " destinations";
    }

    $$(".chip").forEach(chip => {
        chip.classList.toggle("active", chip.dataset.type === activeType);
        chip.setAttribute("aria-pressed", String(chip.dataset.type === activeType));
        chip.addEventListener("click", () => {
            activeType = chip.dataset.type;
            $$(".chip").forEach(c => {
                c.classList.toggle("active", c === chip);
                c.setAttribute("aria-pressed", String(c === chip));
            });
            render();
        });
    });
    search.addEventListener("input", render);
    sort.addEventListener("change", render);
    render();
}

/* ---------- Modal ---------- */
let lastFocus = null;
function openModal(d) {
    const modal = $("#destination-modal");
    if (!modal) return;
    lastFocus = document.activeElement;
    const art = $(".card-art", modal);
    art.className = "card-art " + TYPE_ART[d.type];
    art.textContent = d.icon;
    $("#modal-title", modal).textContent = d.name;
    $("#modal-meta", modal).textContent = "📍 " + d.town + " · ⏱ " + d.duration + " · ★ " + d.rating.toFixed(1);
    $("#modal-summary", modal).textContent = d.summary;
    const ul = $("#modal-highlights", modal);
    ul.replaceChildren(...d.highlights.map(h => el("li", "", h)));
    $("#modal-price", modal).textContent = "From " + rand(d.price) + " per person";
    $("#modal-book", modal).href = "booking.html?tour=" + encodeURIComponent(d.id);
    modal.classList.add("open");
    $(".modal-close", modal).focus();
}
function closeModal() {
    const modal = $("#destination-modal");
    if (!modal) return;
    modal.classList.remove("open");
    if (lastFocus) lastFocus.focus();
}
function initModal() {
    const modal = $("#destination-modal");
    if (!modal) return;
    $(".modal-close", modal).addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });
}

/* ---------- Season planner ---------- */
function initSeason() {
    const select = $("#season-select");
    const out = $("#season-result");
    if (!select || !out) return;
    const month = new Date().getMonth();
    const current = [11, 0, 1].includes(month) ? "summer" : month <= 4 ? "autumn" : month <= 7 ? "winter" : "spring";
    select.value = current;
    function show() {
        const s = SEASONS[select.value];
        out.replaceChildren();
        const p1 = el("p");
        p1.append(el("strong", "", s.months), document.createTextNode(" · " + s.weather));
        out.append(p1, el("p", "", s.tip));
    }
    select.addEventListener("change", show);
    show();
}

/* ---------- Form validation helpers ---------- */
function setFieldState(input, message) {
    const group = input.closest(".form-group");
    const error = group ? $(".error", group) : null;
    if (group) {
        group.classList.toggle("invalid", !!message);
        group.classList.toggle("valid", !message);
    }
    if (error) error.textContent = message || "";
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
}

const RULES = {
    name: (v) => !v ? "Please enter your name." :
        !/^[A-Za-zÀ-ÿ' -]{2,60}$/.test(v) ? "Use 2–60 letters, spaces, hyphens or apostrophes." : "",
    email: (v) => !v ? "Please enter your email address." :
        !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Enter a valid email, e.g. name@example.com." : "",
    phone: (v) => !v ? "Please enter your phone number." :
        !/^(\+27|0)[6-8][0-9]\s?\d{3}\s?\d{4}$/.test(v) ? "Use a South African number, e.g. 082 123 4567." : ""
};

/* ---------- Booking form ---------- */
function initBooking() {
    const form = $("#booking-form");
    if (!form) return;
    const tourSelect = $("#tour");
    DESTINATIONS.forEach(d => {
        const opt = el("option", "", d.name + " (" + rand(d.price) + " pp)");
        opt.value = d.id;
        tourSelect.appendChild(opt);
    });
    const preset = new URLSearchParams(window.location.search).get("tour");
    if (preset && DESTINATIONS.some(d => d.id === preset)) tourSelect.value = preset;

    const dateInput = $("#date");
    const today = new Date();
    const min = new Date(today.getTime() + 2 * 86400000);
    const max = new Date(today.getTime() + 365 * 86400000);
    dateInput.min = min.toISOString().split("T")[0];
    dateInput.max = max.toISOString().split("T")[0];

    const adults = $("#adults");
    const children = $("#children");
    const extras = $$("input[name='extras']", form);

    function calc() {
        const d = DESTINATIONS.find(x => x.id === tourSelect.value);
        const a = Math.max(0, parseInt(adults.value, 10) || 0);
        const c = Math.max(0, parseInt(children.value, 10) || 0);
        const people = a + c;
        const base = d ? d.price * a + d.price * 0.5 * c : 0;
        const extrasTotal = extras.filter(x => x.checked).reduce((sum, x) => sum + Number(x.dataset.price) * people, 0);
        const discount = people >= 6 ? (base + extrasTotal) * 0.1 : 0;
        const total = base + extrasTotal - discount;
        $("#sum-tour").textContent = d ? d.name : "—";
        $("#sum-people").textContent = a + " adult(s), " + c + " child(ren)";
        $("#sum-base").textContent = rand(Math.round(base));
        $("#sum-extras").textContent = rand(Math.round(extrasTotal));
        $("#sum-discount").textContent = discount ? "− " + rand(Math.round(discount)) : "R0";
        $("#sum-total").textContent = rand(Math.round(total));
        return { d, a, c, total };
    }
    form.addEventListener("input", calc);
    form.addEventListener("change", calc);
    calc();

    function validate() {
        let ok = true;
        ok = setFieldState(tourSelect, tourSelect.value ? "" : "Please choose a tour.") && ok;
        const dv = dateInput.value;
        let dateMsg = "";
        if (!dv) dateMsg = "Please choose a date.";
        else if (dv < dateInput.min) dateMsg = "Bookings need at least 2 days' notice.";
        else if (dv > dateInput.max) dateMsg = "Bookings open up to 12 months ahead.";
        ok = setFieldState(dateInput, dateMsg) && ok;
        const a = parseInt(adults.value, 10);
        ok = setFieldState(adults, Number.isInteger(a) && a >= 1 && a <= 20 ? "" : "Enter 1–20 adults.") && ok;
        const c = parseInt(children.value || "0", 10);
        ok = setFieldState(children, Number.isInteger(c) && c >= 0 && c <= 20 ? "" : "Enter 0–20 children.") && ok;
        ["name", "email", "phone"].forEach(f => {
            const input = $("#" + f, form);
            ok = setFieldState(input, RULES[f](input.value.trim())) && ok;
        });
        return ok;
    }

    $$("input, select, textarea", form).forEach(i => i.addEventListener("blur", () => {
        if (RULES[i.id]) setFieldState(i, RULES[i.id](i.value.trim()));
    }));

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const alert = $("#booking-alert");
        if (!validate()) {
            const first = $(".form-group.invalid input, .form-group.invalid select", form);
            if (first) first.focus();
            alert.classList.remove("show");
            return;
        }
        const r = calc();
        const ref = "GRE-" + Date.now().toString().slice(-6);
        const date = new Date(dateInput.value).toLocaleDateString("en-ZA", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
        alert.replaceChildren();
        alert.appendChild(el("strong", "", "Booking request received! Reference " + ref));
        alert.appendChild(el("p", "", "Thank you, " + $("#name").value.trim() + ". We've reserved " + r.d.name +
            " for " + (r.a + r.c) + " guest(s) on " + date + ". Estimated total: " + rand(Math.round(r.total)) +
            ". We'll email " + $("#email").value.trim() + " within 24 hours to confirm."));
        alert.classList.add("show");
        alert.scrollIntoView({ behavior: "smooth", block: "center" });
        showToast("Booking request sent ✔");
    });
}

/* ---------- Contact form ---------- */
function initContact() {
    const form = $("#contact-form");
    if (!form) return;
    const message = $("#message");
    const counter = $("#char-count");
    message.addEventListener("input", () => { counter.textContent = message.value.length + " / 500"; });

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        let ok = true;
        ["name", "email"].forEach(f => {
            const input = $("#" + f, form);
            ok = setFieldState(input, RULES[f](input.value.trim())) && ok;
        });
        const subject = $("#subject");
        ok = setFieldState(subject, subject.value ? "" : "Please choose a subject.") && ok;
        const len = message.value.trim().length;
        ok = setFieldState(message, len < 10 ? "Your message should be at least 10 characters." : len > 500 ? "Keep it under 500 characters." : "") && ok;
        const alert = $("#contact-alert");
        if (!ok) { alert.classList.remove("show"); $(".form-group.invalid input, .form-group.invalid select, .form-group.invalid textarea", form).focus(); return; }
        alert.textContent = "Thanks, " + $("#name").value.trim() + "! Your message has been sent. Our travel team replies within one working day.";
        alert.classList.add("show");
        form.reset();
        counter.textContent = "0 / 500";
        $$(".form-group", form).forEach(g => g.classList.remove("valid"));
        showToast("Message sent ✔");
    });
}

/* ---------- Accordion ---------- */
function initAccordion() {
    $$(".accordion-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const open = btn.getAttribute("aria-expanded") === "true";
            $$(".accordion-btn").forEach(b => {
                b.setAttribute("aria-expanded", "false");
                document.getElementById(b.getAttribute("aria-controls")).style.maxHeight = null;
            });
            if (!open) {
                btn.setAttribute("aria-expanded", "true");
                const panel = document.getElementById(btn.getAttribute("aria-controls"));
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });
}

/* ---------- Newsletter ---------- */
function initNewsletter() {
    const form = $("#newsletter-form");
    if (!form) return;
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = $("#newsletter-email");
        if (RULES.email(input.value.trim())) { showToast("Please enter a valid email address."); input.focus(); return; }
        form.reset();
        showToast("You're subscribed – welcome aboard! 🌊");
    });
}

/* ---------- Footer year ---------- */
function initYear() { $$(".year").forEach(y => { y.textContent = new Date().getFullYear(); }); }

document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initReveal();
    initCounters();
    initFeatured();
    initDestinations();
    initModal();
    initSeason();
    initBooking();
    initContact();
    initAccordion();
    initNewsletter();
    initYear();
});
