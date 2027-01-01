// Connects the page to the rules. The rules themselves are in the other files.
const data = loadData();

onSubmit("application-form", (form) => {
  const application = { company: form.get("company").trim(), role: form.get("role").trim(), status: "Applied", lastNews: form.get("date") };
  const problem = checkApplication(application, data.applications, TODAY);
  if (!problem) data.applications.push(application);
  return problem;
});

function statusSelect(application) {
  const select = document.createElement("select");
  select.setAttribute("aria-label", `Status of ${application.company}`);
  select.append(...STATUSES.map((s) => new Option(s, s, false, s === application.status)));
  select.addEventListener("change", change(() => {
    application.status = select.value;
    application.lastNews = TODAY;
  }));
  return select;
}

function draw() {
  byId("summary").textContent = `Follow-ups due today: ${data.applications.filter((a) => isDue(a, TODAY)).length}`;
  fill("applications", sorted(data.applications).map((a) => {
    const next = nextFollowUp(a);
    const when = !next ? "closed" : isDue(a, TODAY) ? "follow up now" : `next on ${next}`;
    const extra = next ? [button("I followed up", change(() => { a.lastNews = TODAY; }))] : [];
    return row(`${a.company}, ${a.role}: ${when}`, statusSelect(a), ...extra);
  }), "No applications yet.");
}

draw();
