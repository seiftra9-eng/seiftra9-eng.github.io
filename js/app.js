/* Builds the page from js/data.js. You normally do not need to edit this file. */
(function () {
  "use strict";
  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // escape text and outline [placeholders]
  const t = (v) => esc(v).replace(/\[[^\]]+\]/g, '<span class="ph">$&</span>');
  const list = (items) => `<ul>${items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`;
  const chips = (items) => `<ul class="chips">${items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>`;
  const table = (cols, rows, flags = []) =>
    `<table><thead><tr>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${rows
      .map((r, i) => `<tr>${r.map((c, j) => `<td${flags.includes(i + ":" + j) ? ' class="flag"' : ""}>${esc(c)}</td>`).join("")}</tr>`)
      .join("")}</tbody></table>`;

  let toastTimer;
  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.textContent = ""), 4000);
  }

  /* ----- simple text bindings ----- */
  $$("[data-bind]").forEach((el) => {
    const value = el.dataset.bind.split(".").reduce((o, k) => o && o[k], D);
    if (value) el.innerHTML = t(value);
  });
  if (!D.profile.name.includes("[")) document.title = `${D.profile.name} | ${D.profile.title}`;
  const photo = $("#photo");
  photo.src = D.profile.photo;
  if (!D.profile.photo.includes("placeholder")) photo.alt = `Photo of ${D.profile.name}`;

  /* ----- social links ----- */
  const c = D.contact;
  const icons = {
    LinkedIn: "M4.98 3.5a2.5 2.5 0 110 5 2.5 2.5 0 010-5zM3 9.5h4V21H3zm6.5 0h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 3.200 0 3.9 2.100 3.900 4.9V21h-4v-6c0-1.400 0-3-1.900-3s-2.100 1.400-2.100 2.900V21h-3.500z",
    GitHub: "M12 2a10 10 0 00-3.2 19.500c.500.100.700-.200.700-.500v-1.700c-2.800.600-3.400-1.300-3.400-1.300-.400-1.200-1.100-1.500-1.100-1.500-.900-.600.100-.600.100-.600 1 .100 1.500 1 1.500 1 .900 1.500 2.300 1.100 2.900.800.100-.600.300-1.100.600-1.300-2.200-.300-4.600-1.100-4.600-5 0-1.100.400-2 1-2.700-.100-.300-.400-1.300.100-2.700 0 0 .800-.300 2.700 1a9.400 9.400 0 015 0c1.900-1.300 2.700-1 2.700-1 .500 1.400.200 2.400.100 2.700.600.700 1 1.600 1 2.700 0 3.900-2.300 4.700-4.600 5 .400.300.700.900.700 1.900V21c0 .300.200.600.700.500A10 10 0 0012 2z",
    Email: "M3 5h18a1 1 0 011 1v12a1 1 0 01-1 1H3a1 1 0 01-1-1V6a1 1 0 011-1zm9 8L4.500 7.500V17h15V7.500zm0-2.400L18.700 7H5.300z"
  };
  const links = { LinkedIn: c.linkedin, GitHub: c.github, Email: c.email ? "mailto:" + c.email : "" };
  $("#socials").innerHTML = Object.entries(links)
    .map(([name, url]) => `<li><a href="${url ? esc(url) : "#contact"}" aria-label="${name}" ${url ? "" : `data-missing="${name}"`} ${url && name !== "Email" ? 'target="_blank" rel="noopener"' : ""}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[name]}"/></svg></a></li>`)
    .join("");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-missing]");
    if (a) toast(`${a.dataset.missing} link not added yet.`);
  });

  $("#keywords").innerHTML = D.profile.keywords.map((k) => `<li>${t(k)}</li>`).join("");

  /* ----- hero: raw data vs report (invented data) ----- */
  const demo = {
    raw: () => table(["Date", "Branch", "Amount"], [
      ["3/1/26", " cairo", "12500"], ["04-Jan-2026", "Alex.", "9,800 EGP"], ["2026.01.05", "GIZA", "7400"],
      ["3/1/26", " cairo", "12500"], ["6 Jan", "Alexandria", ""], ["07/01/26", "Cairo ", "11,200"], ["8-1", "giza", "8100"], ["9/1/26", "alex", "10300"]
    ], ["0:0", "0:1", "1:1", "1:2", "2:0", "2:1", "3:0", "3:1", "3:2", "4:0", "4:2", "5:1", "6:0", "6:1", "7:1"]),
    report: () => {
      const sales = [["Cairo", 23700], ["Alexandria", 20100], ["Giza", 15500]];
      const total = sales.reduce((s, r) => s + r[1], 0), max = sales[0][1], fmt = (n) => n.toLocaleString("en-US");
      return `<div class="kpis"><div><span>Total sales (EGP)</span><b>${fmt(total)}</b></div><div><span>Duplicates removed</span><b>1</b></div><div><span>Rows to review</span><b>1</b></div></div>
        <h4>Sales by branch (EGP)</h4><div class="bars">${sales.map(([n, v]) => `<div class="bar-row" title="${n}: ${fmt(v)} EGP"><span>${n}</span><span><i style="width:${(v / max) * 100}%"></i></span><b>${fmt(v)}</b></div>`).join("")}</div>`;
    }
  };
  function showDemo(view) {
    $("#demo").innerHTML = demo[view]();
    $$(".switch button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === view));
  }
  $$(".switch button").forEach((b) => b.addEventListener("click", () => showDemo(b.dataset.view)));
  showDemo("report");

  /* ----- about ----- */
  $("#about-text").innerHTML = D.about.paragraphs.map((p) => `<p>${t(p)}</p>`).join("");
  $("#about-points").innerHTML = D.about.points.map((p) => `<li><strong>${t(p.title)}</strong><span>${t(p.text)}</span></li>`).join("");

  /* ----- projects ----- */
  const filters = ["All", ...D.categories];
  $("#filters").innerHTML = filters.map((f) => `<button type="button" data-f="${esc(f)}">${esc(f)}</button>`).join("");
  function renderProjects(filter) {
    const shown = D.projects.filter((p) => filter === "All" || p.categories.includes(filter));
    $$("#filters button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.f === filter));
    $("#count").textContent = `Showing ${shown.length} of ${D.projects.length} projects`;
    $("#gallery").innerHTML = shown.length ? shown.map((p) => `
      <article class="card">
        <img src="${esc(p.thumbnail)}" alt="${esc(p.title)} preview" loading="lazy" width="640" height="360">
        <div class="card-body">
          <h3>${t(p.title)}</h3>
          <p>${t(p.summary)}</p>
          <dl><dt>Business problem</dt><dd>${t(p.problem)}</dd><dt>Solution</dt><dd>${t(p.solution)}</dd>
          ${p.results.length ? `<dt>Verified results</dt><dd>${p.results.map(t).join("<br>")}</dd>` : ""}</dl>
          ${chips(p.tools)}
          <div class="card-foot"><button type="button" class="btn" data-id="${esc(p.id)}" aria-label="View project: ${esc(p.title)}">View project</button>${p.isSample ? '<span class="badge">Sample data</span>' : ""}</div>
        </div>
      </article>`).join("") : '<p class="empty">No projects in this category yet. Choose “All” to see every project.</p>';
  }
  $("#filters").addEventListener("click", (e) => e.target.dataset.f && renderProjects(e.target.dataset.f));
  renderProjects("All");

  /* ----- project detail window ----- */
  const modal = $("#modal");
  let opener;
  function openProject(id) {
    const p = D.projects.find((x) => x.id === id);
    if (!p) return;
    const shots = p.screenshots.length ? p.screenshots : [p.thumbnail];
    modal.innerHTML = `
      <div class="m-head"><h3 id="m-title">${t(p.title)}</h3><button type="button" class="btn" data-close>Close</button></div>
      <div class="m-body">
        <img class="shot" src="${esc(shots[0])}" alt="${esc(p.title)} screenshot 1">
        ${shots.length > 1 ? `<div class="thumbs">${shots.map((s, i) => `<button type="button" data-shot="${i}" aria-label="Show screenshot ${i + 1}" aria-current="${i === 0}"><img src="${esc(s)}" alt=""></button>`).join("")}</div>` : ""}
        ${p.screenshots.length ? "" : '<p class="badge">Illustrative layout with invented figures. It is not a screenshot of a client workbook.</p>'}
        <h4>Business problem</h4><p>${t(p.problem)}</p>
        <h4>Solution</h4><p>${t(p.solution)}</p>
        <h4>Features</h4>${list(p.features)}
        <h4>Tools and formulas</h4>${chips(p.tools)}
        <h4>Business value</h4><p>${t(p.value)}</p>
        ${p.results.length ? `<h4>Verified results</h4>${list(p.results)}` : ""}
        <h4>Sample data (invented)</h4><div class="scroll">${table(p.sampleData.columns, p.sampleData.rows)}</div>
        <p class="actions"><a class="btn primary" href="#contact" data-ask="${esc(p.title)}">Ask about a similar solution</a></p>
      </div>`;
    opener = document.activeElement;
    modal.showModal();
    modal.scrollTop = 0;
    document.body.classList.add("locked");
  }
  $("#gallery").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-id]");
    if (b) openProject(b.dataset.id);
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest("[data-close]")) return modal.close();
    const shot = e.target.closest("[data-shot]");
    if (shot) {
      const img = $("img", shot);
      $(".shot", modal).src = img.src;
      $$("[data-shot]", modal).forEach((b) => b.setAttribute("aria-current", b === shot));
    }
    const ask = e.target.closest("[data-ask]");
    if (ask) {
      e.preventDefault();
      opener = null;
      modal.close();
      document.body.classList.remove("locked");
      $("#f-subject").value = "Question about: " + ask.dataset.ask;
      $("#contact").scrollIntoView();
      $("#f-name").focus({ preventScroll: true });
    }
  });
  modal.addEventListener("close", () => {
    document.body.classList.remove("locked");
    if (opener) opener.focus({ preventScroll: true });
  });

  /* ----- experience, skills, services ----- */
  $("#timeline").innerHTML = D.experience.map((x) => `
    <li><div class="when">${t(x.dates)}</div><div class="what">
      <h3>${t(x.title)}</h3><p>${t(x.company)}</p>
      <h4>Responsibilities</h4>${list(x.responsibilities)}
      ${x.achievements.length ? `<h4>Achievements</h4>${list(x.achievements)}` : ""}
    </div></li>`).join("");
  $("#skill-groups").innerHTML = D.skills.map((g) => `<div><h3>${t(g.group)}</h3>${list(g.items)}</div>`).join("");
  $("#service-list").innerHTML = D.services.map((s) => `<li><h3>${t(s.title)}</h3><p>${t(s.text)}</p><p class="gain">${t(s.benefit)}</p></li>`).join("");

  /* ----- resume ----- */
  const r = D.resume;
  const entries = (items) => items.map((i) => `<p><strong>${t(i.title)}</strong><br>${t(i.place)}<br>${t(i.dates)}</p>`).join("");
  $("#resume-body").innerHTML = `
    <div class="full"><h3>Professional summary</h3><p>${t(r.summary)}</p></div>
    <div><h3>Work experience</h3>${entries(D.experience.map((x) => ({ title: x.title, place: x.company, dates: x.dates })))}</div>
    <div><h3>Technical skills</h3>${D.skills.map((g) => `<p><strong>${t(g.group)}</strong><br>${g.items.map(t).join(", ")}</p>`).join("")}</div>
    <div><h3>Education</h3>${entries(r.education)}</div>
    <div><h3>Courses and certifications</h3>${entries(r.courses)}</div>`;
  const cv = $("#cv");
  if (r.cvFile) { cv.href = r.cvFile; cv.setAttribute("download", ""); }
  else cv.addEventListener("click", (e) => { e.preventDefault(); $("#cv-note").textContent = "The CV file is not available yet. Please ask for it through the contact form."; });

  /* ----- testimonials ----- */
  $("#quotes").innerHTML = D.testimonials.length
    ? `<div class="quotes">${D.testimonials.map((q) => `<blockquote><p>${t(q.quote)}</p><footer><strong>${t(q.name)}</strong>, ${t(q.role)}</footer></blockquote>`).join("")}</div>`
    : '<div class="empty"><h3>No testimonials published yet</h3><p>Only real feedback from real clients will appear here.</p><a class="btn" href="#contact">Start a project</a></div>';

  /* ----- contact details ----- */
  const av = $("#availability");
  av.className = "avail" + (c.available ? " on" : "");
  av.innerHTML = t(c.availability);
  const link = (url, label) => (url ? `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)}</a>` : null);
  $("#contact-list").innerHTML = [
    ["Email", c.email ? `<a href="mailto:${esc(c.email)}">${esc(c.email)}</a>` : t("[Your email]")],
    ["LinkedIn", link(c.linkedin, c.linkedin.replace(/^https?:\/\/(www\.)?/, "")) || t("[Your LinkedIn]")],
    ["GitHub", link(c.github, c.github.replace(/^https?:\/\//, "")) || t("[Your GitHub]")],
    ["Location", t(c.location)]
  ].map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");

  /* ----- contact form ----- */
  const form = $("#form"), status = $("#form-status");
  const rules = {
    name: (v) => (v.length < 2 ? "Enter your name." : ""),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email address like name@example.com."),
    subject: (v) => (v.length < 3 ? "Enter a subject of at least 3 characters." : ""),
    message: (v) => (v.length < 10 ? "Write at least 10 characters about what you need." : "")
  };
  function check(field) {
    const message = rules[field.name](field.value.trim());
    field.setAttribute("aria-invalid", !!message);
    $("#e-" + field.name).textContent = message;
    return !message;
  }
  Object.keys(rules).forEach((n) => form.elements[n].addEventListener("input", (e) => e.target.hasAttribute("aria-invalid") && check(e.target)));
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";
    const bad = Object.keys(rules).map((n) => form.elements[n]).filter((f) => !check(f));
    if (bad.length) return bad[0].focus();
    if (form.elements._gotcha.value) return; // spam bot
    const data = Object.fromEntries(new FormData(form));
    const { endpoint, accessKey } = D.form;
    if (!endpoint) {
      if (!c.email) { status.textContent = "Your message was not sent: this form is not connected yet."; return; }
      location.href = `mailto:${c.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(`${data.message}\n\nFrom: ${data.name} (${data.email})`)}`;
      status.textContent = `Your email app should open. Press send there, or write to ${c.email}.`;
      return;
    }
    const button = $("button[type=submit]", form);
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(accessKey ? { ...data, access_key: accessKey } : data) });
      if (!res.ok) throw new Error(res.status);
      form.reset();
      $$("[aria-invalid]", form).forEach((f) => f.removeAttribute("aria-invalid"));
      status.textContent = "Message sent. Thank you.";
    } catch {
      status.textContent = "The message could not be sent. Check your connection and try again, or email me directly.";
    } finally {
      button.disabled = false;
    }
  });

  /* ----- navigation ----- */
  const nav = $("#nav"), menu = $(".menu-btn");
  const setMenu = (open) => { nav.classList.toggle("open", open); menu.setAttribute("aria-expanded", open); menu.textContent = open ? "Close" : "Menu"; };
  menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); } });
  const sections = $$("main section");
  function spy() {
    let current = sections[0].id;
    sections.forEach((s) => { if (s.getBoundingClientRect().top < 140) current = s.id; });
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = "contact";
    $$("a", nav).forEach((a) => a.setAttribute("aria-current", a.hash === "#" + current));
  }
  addEventListener("scroll", spy, { passive: true });
  spy();
  // content is built after load, so re-apply a #section link
  if (location.hash && $(location.hash)) $(location.hash).scrollIntoView();
})();
