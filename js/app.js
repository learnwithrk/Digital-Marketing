/* Shared helpers for the hub page (plain <script>, no build step). */
const QuizApp = (() => {
  function escapeHtml(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function renderTopbar() {
    const el = document.getElementById("topbar");
    if (!el) return;
    el.innerHTML = `
      <div class="container">
        <a class="brand" href="index.html">
          <span class="brand-mark">§</span>
          <span class="brand-name">Digital Marketing — Learning Hub</span>
        </a>
      </div>`;
  }
  return { escapeHtml, renderTopbar };
})();
