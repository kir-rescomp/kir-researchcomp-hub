/* Fills the status panel in the landing page hero from status/current.json */
document$.subscribe(() => {
  const panel = document.getElementById("kir-hero-status");
  if (!panel) return;
  const head = (state, text) => {
    const el = document.createElement("span");
    el.className = `kir-status__head kir-status__head--${state}`;
    el.textContent = text;
    return el;
  };
  fetch("/kir-researchcomp-hub/status/current.json")
    .then(r => r.json())
    .then(({ services }) => {
      const has = (...s) => services.some(x => s.includes(x.status));
      const [state, text] =
        has("degraded", "down") ? ["degraded", "Service disruption"] :
        has("maintenance")      ? ["maintenance", "Maintenance in progress"] :
        services.every(x => x.status === "operational")
                                ? ["operational", "All BMRC services operational"] :
                                  ["unknown", "Some services affected"];
      const list = document.createElement("ul");
      services.forEach(s => {
        const li = document.createElement("li");
        li.className = `kir-status__item kir-status__item--${s.status}`;
        li.textContent = s.name;
        if (s.status !== "operational") li.append(` (${s.status})`);
        list.append(li);
      });
      panel.replaceChildren(head(state, text), list);
    })
    .catch(() => panel.replaceChildren(head("unknown", "Status unavailable")));
});
