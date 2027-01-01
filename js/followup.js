// Dates are text like 2027-01-10. UTC keeps the day count right in every time zone.
function addDays(date, days) {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * 86400000).toISOString().slice(0, 10);
}

const WAIT_DAYS = 7;
const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];
const CLOSED = ["Offer", "Rejected"];

// application: { company, role, status, lastNews }
function checkApplication(application, others, today) {
  if (!application.company || !application.role) return "Enter a company and a role.";
  if (!application.lastNews || application.lastNews > today) return "Enter a date that is not in the future.";
  const key = (a) => `${a.company}|${a.role}`.toLowerCase();
  return others.some((o) => key(o) === key(application)) ? "This role at this company is already in the list." : "";
}

// The date of the next follow-up, or "" when the application is closed.
function nextFollowUp(application) {
  return CLOSED.includes(application.status) ? "" : addDays(application.lastNews, WAIT_DAYS);
}

function isDue(application, today) {
  const next = nextFollowUp(application);
  return next !== "" && next <= today;
}

// Oldest follow-up first, closed ones last.
function sorted(applications) {
  const key = (a) => nextFollowUp(a) || "9999";
  return [...applications].sort((a, b) => key(a).localeCompare(key(b)));
}

if (typeof module !== "undefined") module.exports = { STATUSES, checkApplication, nextFollowUp, isDue, sorted };
