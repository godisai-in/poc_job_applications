// Reads and writes everything in this browser. Nothing is sent anywhere.
const STORE_KEY = "poc_job_applications";

function loadData() {
  const saved = localStorage.getItem(STORE_KEY);
  return saved ? JSON.parse(saved) : { applications: [] };
}

function saveData(data) {
  localStorage.setItem(STORE_KEY, JSON.stringify(data));
}
