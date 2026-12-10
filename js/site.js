/* ==========================================================
   Reich Lab — site settings + shared header/footer
   ----------------------------------------------------------
   EDIT HERE: the settings below control the whole site.
   ========================================================== */

window.LAB = {
  name: "Reich Lab",
  department: "Psychology & Neuroscience · Ramapo College of New Jersey",
  contactEmail: "creich@ramapo.edu",

  // ---- Join the Lab status ----
  // Set to true when taking new students, false when the lab is full.
  acceptingStudents: true,
  // Shown next to the status, e.g. "Fall 2027" or "Spring 2027".
  recruitingTerm: "Fall 2027",
  // Optional: a deadline line. Leave "" to hide.
  applicationDeadline: "Applications reviewed on a rolling basis."
};

(function () {
  const pages = [
    { href: "index.html", label: "Home" },
    { href: "research.html", label: "Research" },
    { href: "people.html", label: "People" },
    { href: "publications.html", label: "Publications & Posters" },
    { href: "join.html", label: "Join the Lab" }
  ];
  const current = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  const header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML = `
      <div class="container">
        <a class="brand" href="index.html">
          <img class="brand-mark" src="images/logo-mark.svg" alt="">
          <span class="brand-text">
            <span class="brand-name">${LAB.name}</span>
            <span class="brand-sub">Ramapo College</span>
          </span>
        </a>
        <button class="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Menu">☰</button>
        <ul class="nav-links" id="nav-links">
          ${pages.map(p => `<li><a href="${p.href}"${p.href === current ? ' aria-current="page"' : ""}>${p.label}</a></li>`).join("")}
        </ul>
      </div>`;
    const btn = header.querySelector(".nav-toggle");
    const links = header.querySelector(".nav-links");
    btn.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      btn.setAttribute("aria-expanded", open);
    });
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.className = "site-footer";
    footer.innerHTML = `
      <div class="container">
        <div>
          <strong>${LAB.name}</strong><br>
          Behavioral Neuroscience Lab · ${LAB.department}<br>
          Office G257 ·
          505 Ramapo Valley Road, Mahwah, NJ 07430
        </div>
        <div>
          Contact: <a href="mailto:${LAB.contactEmail}">${LAB.contactEmail}</a><br>
          <a href="join.html">Interested in joining?</a><br>
          © ${new Date().getFullYear()} ${LAB.name}
        </div>
        <div style="flex-basis:100%;font-size:.78rem;opacity:.7">
          Page-header background: rat hippocampus confocal image by GerryShaw / EnCor Biotechnology,
          <a href="https://commons.wikimedia.org/wiki/File:Rat_hippocampus_stained_with_antibody_to_NeuN_(green),_myelin_basic_protein_(red)_and_DNA_(blue).jpg">Wikimedia Commons</a>, CC BY-SA 3.0.
          Dr. Reich's portrait: Ramapo College. Lab and conference photos: Reich Lab.
        </div>
      </div>`;
  }

  // Fill any element marked data-lab="key" with the matching setting.
  document.querySelectorAll("[data-lab]").forEach(el => {
    const v = LAB[el.dataset.lab];
    if (v !== undefined) el.textContent = v;
  });
  document.querySelectorAll("[data-lab-mailto]").forEach(el => {
    el.href = "mailto:" + LAB.contactEmail + (el.dataset.labMailto ? "?subject=" + encodeURIComponent(el.dataset.labMailto) : "");
  });
})();

/* Small helper used by People/Publications pages */
window.initials = function (name) {
  return name.replace(/^(Dr\.|Prof\.)\s*/i, "").split(/\s+/).filter(Boolean)
    .map(w => w[0]).slice(0, 2).join("").toUpperCase();
};
window.escapeHTML = function (s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
};
