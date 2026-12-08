// Same image runs in both environments; the hostname tells them apart.
// Shown in the footer as evidence of which release is live.
const env = location.hostname.startsWith("qa.") ? "QA" : "Production";
document.body.dataset.env = env.toLowerCase();

const envBadge = document.getElementById("env");
if (envBadge) envBadge.textContent = env;

const commit = document.getElementById("commit");
if (commit) {
  fetch("/version.json", { cache: "no-store" })
    .then((response) => response.json())
    .then((version) => {
      commit.textContent = version.commit.slice(0, 7);
      commit.title = "Built " + version.built_at;
    })
    .catch(() => {
      commit.textContent = "local";
    });
}
