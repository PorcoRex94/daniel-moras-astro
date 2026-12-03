const form = document.querySelector("[data-equipment-filters]");
const cards = [...document.querySelectorAll("[data-equipment-card]")];
const count = document.querySelector("[data-results-count]");
const label = document.querySelector("[data-results-label]");
const empty = document.querySelector("[data-empty-state]");
const active = document.querySelector("[data-active-filter]");
const pagination = document.querySelector("[data-pagination]");
const pageLabel = document.querySelector("[data-page-label]");
const previous = document.querySelector("[data-previous-page]");
const next = document.querySelector("[data-next-page]");
const fields = ["rubro", "category", "brand", "technology"];
const pageSize = 12;
let page = 1;

if (form instanceof HTMLFormElement) {
  const field = (name) => form.elements.namedItem(name);
  const normalize = (value) => String(value ?? "").trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
  const value = (name) => field(name)?.value ?? "";
  const hasVideo = () => field("video") instanceof HTMLInputElement && field("video").checked;
  const contexts = (card) => JSON.parse(card.dataset.contexts || "[]");
  const matches = (card, ignored = "", override = "") => {
    const data = card.dataset;
    const selected = (name) => name === ignored ? override : value(name);
    const matchesValue = (name, candidate) => !selected(name) || normalize(selected(name)) === normalize(candidate);
    const rubroOnly = !selected("category") && !selected("technology");
    const contextualMatch = contexts(card).some((contexto) =>
      matchesValue("rubro", contexto.rubro)
      && matchesValue("category", contexto.categoryId)
      && matchesValue("technology", contexto.technology),
    );
    const linkedRubro = rubroOnly && selected("rubro") && (data.rubros ?? "").split(",").some((item) => normalize(item) === normalize(selected("rubro")));
    return (contextualMatch || linkedRubro)
      && matchesValue("brand", data.brand)
      && (!value("q") || normalize(data.name).includes(normalize(value("q"))))
      && (!hasVideo() || data.video === "true");
  };
  const readUrl = () => {
    const params = new URLSearchParams(location.search);
    for (const name of fields) {
      const control = field(name);
      if (control instanceof HTMLSelectElement) {
        const option = [...control.options].find((item) => normalize(item.value) === normalize(params.get(name)));
        control.value = option?.value ?? "";
      }
    }
    if (field("q") instanceof HTMLInputElement) field("q").value = params.get("q") ?? "";
    if (field("video") instanceof HTMLInputElement) field("video").checked = params.get("video") === "1";
    const requested = Number.parseInt(params.get("pagina") ?? "1", 10);
    page = Number.isFinite(requested) && requested > 0 ? requested : 1;
  };
  const writeUrl = () => {
    const url = new URL(location.href);
    for (const name of [...fields, "q", "video", "pagina"]) url.searchParams.delete(name);
    for (const name of [...fields, "q"]) if (value(name)) url.searchParams.set(name, value(name));
    if (hasVideo()) url.searchParams.set("video", "1");
    if (page > 1) url.searchParams.set("pagina", String(page));
    history.replaceState({}, "", url);
  };
  const update = (sync = false) => {
    const results = cards.filter((card) => matches(card));
    const totalPages = Math.max(1, Math.ceil(results.length / pageSize));
    page = Math.min(page, totalPages);
    const visible = new Set(results.slice((page - 1) * pageSize, page * pageSize));
    cards.forEach((card) => {
      card.hidden = !visible.has(card);
      if (card.hidden) return;
      const contexto = contexts(card).find((item) =>
        (!value("rubro") || normalize(item.rubro) === normalize(value("rubro")))
        && (!value("category") || normalize(item.categoryId) === normalize(value("category")))
        && (!value("technology") || normalize(item.technology) === normalize(value("technology"))),
      ) ?? contexts(card)[0];
      if (!contexto) return;
      const category = card.querySelector("[data-card-category]");
      const subcategory = card.querySelector("[data-card-subcategory]");
      const tag0 = card.querySelector('[data-card-tag="0"]');
      const tag1 = card.querySelector('[data-card-tag="1"]');
      if (category) category.textContent = contexto.category;
      if (subcategory) subcategory.textContent = contexto.subcategory;
      if (tag0) tag0.textContent = contexto.category;
      if (tag1) tag1.textContent = contexto.subcategory;
    });
    for (const name of fields) {
      const control = field(name);
      if (!(control instanceof HTMLSelectElement)) continue;
      for (const option of control.options) {
        if (!option.value) continue;
        option.disabled = !cards.some((card) => matches(card, name, option.value));
      }
    }
    if (count) count.textContent = String(results.length);
    if (label) label.textContent = results.length === 1 ? "equipo encontrado" : "equipos encontrados";
    if (empty instanceof HTMLElement) empty.hidden = results.length !== 0;
    if (active instanceof HTMLElement) active.hidden = ![...fields, "q"].some(value) && !hasVideo();
    if (pagination instanceof HTMLElement) pagination.hidden = totalPages <= 1;
    if (pageLabel) pageLabel.textContent = `Página ${page} de ${totalPages}`;
    if (previous instanceof HTMLButtonElement) previous.disabled = page <= 1;
    if (next instanceof HTMLButtonElement) next.disabled = page >= totalPages;
    if (sync) writeUrl();
  };
  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("change", () => { page = 1; update(true); });
  field("q")?.addEventListener("input", () => { page = 1; update(true); });
  for (const button of document.querySelectorAll("[data-reset-filters], [data-reset-filters-secondary], [data-empty-reset]")) {
    button.addEventListener("click", () => { form.reset(); page = 1; update(true); });
  }
  previous?.addEventListener("click", () => { page -= 1; update(true); });
  next?.addEventListener("click", () => { page += 1; update(true); });
  window.addEventListener("popstate", () => { readUrl(); update(); });
  readUrl();
  update();
}
