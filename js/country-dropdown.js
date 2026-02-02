/* Custom Country dropdown UI (flags + code + search)
   - Does NOT modify main.js
   - Uses existing #countryInput + #globalCountry datalist
   - On select: sets #countryInput.value and dispatches 'change' so your existing logic runs
*/
"use strict";

(function () {
  const countryInput = document.getElementById("countryInput");
  const datalist = document.getElementById("globalCountry");
  const dropdown = document.getElementById("wl-country-dropdown");
  const search = document.getElementById("wl-country-search");
  const optionsHost = document.getElementById("wl-country-options");

  if (!countryInput || !datalist || !dropdown || !search || !optionsHost) return;

  const parseValue = (value) => {
    // expected: "US United States" (code + space + name)
    const trimmed = String(value || "").trim();
    const code = trimmed.slice(0, 2).toUpperCase();
    const name = trimmed.slice(2).trim();
    return { code, name };
  };

  const flagUrl = (code) => `https://flagcdn.com/w40/${String(code).toLowerCase()}.png`;

  const getAllCountries = () =>
    Array.from(datalist.querySelectorAll("option"))
      .map((opt) => parseValue(opt.value))
      .filter((c) => c.code && c.name);

  const renderList = (filterText = "") => {
    const q = String(filterText || "").trim().toLowerCase();
    const all = getAllCountries();
    const filtered = q
      ? all.filter(({ code, name }) => `${code} ${name}`.toLowerCase().includes(q))
      : all;

    if (filtered.length === 0) {
      optionsHost.innerHTML = `<div class="wl-country-option wl-empty">No results</div>`;
      return;
    }

    optionsHost.innerHTML = filtered
      .slice(0, 250) // safety cap
      .map(
        ({ code, name }) => `
          <div class="wl-country-option" role="option" data-code="${code}" data-name="${name}">
            <img class="wl-flag" src="${flagUrl(code)}" alt="${code} flag" loading="lazy">
            <div class="wl-name">${name}</div>
            <div class="wl-code">${code}</div>
          </div>
        `
      )
      .join("");
  };

  const open = () => {
    dropdown.classList.remove("hidden");
    dropdown.setAttribute("aria-hidden", "false");
    search.value = "";
    renderList("");
    // focus search input after open
    setTimeout(() => search.focus(), 0);
  };

  const close = () => {
    dropdown.classList.add("hidden");
    dropdown.setAttribute("aria-hidden", "true");
  };

  const isOpen = () => !dropdown.classList.contains("hidden");

  // Re-render when datalist is populated (fetch is async in main.js)
  const obs = new MutationObserver(() => {
    if (isOpen()) renderList(search.value);
  });
  obs.observe(datalist, { childList: true, subtree: true });

  // Open when clicking the country input / chevron area
  countryInput.addEventListener("focus", () => open());
  countryInput.addEventListener("click", () => open());

  // Filter as you type in the dropdown search
  search.addEventListener("input", () => renderList(search.value));

  // Pick an option
  optionsHost.addEventListener("click", (e) => {
    const el = e.target && e.target.closest ? e.target.closest(".wl-country-option") : null;
    if (!el || el.classList.contains("wl-empty")) return;

    const code = el.getAttribute("data-code") || "";
    const name = el.getAttribute("data-name") || "";

    countryInput.value = `${code} ${name}`.trim();
    // Trigger your existing handler in main.js
    countryInput.dispatchEvent(new Event("change", { bubbles: true }));
    close();
    countryInput.blur();
  });

  // Close on outside click
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!t) return;
    const clickedInside =
      dropdown.contains(t) || countryInput.contains(t) || (t.closest && t.closest(".wl-country-wrapper"));
    if (!clickedInside) close();
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") close();
  });
})();

