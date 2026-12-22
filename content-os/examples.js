// The examples only switch between the supplied illustrations, drafts and frames.
for (const group of document.querySelectorAll("[data-switch]")) {
  const options = group.querySelectorAll(".cos-options [data-show]");
  const panels = group.querySelectorAll("[data-panel]");
  for (const control of group.querySelectorAll("[data-show]")) {
    control.addEventListener("click", () => {
      const { show, opening } = control.dataset;
      for (const option of options) {
        option.setAttribute("aria-pressed", String(option.dataset.show === show));
      }
      for (const panel of panels) panel.hidden = panel.dataset.panel !== show;
      if (opening) {
        for (const version of group.querySelectorAll("[data-version]")) {
          version.hidden = version.dataset.version !== opening;
        }
      }
      // A reply hides its own button. Follow it to the next part of the example.
      if (control.closest("[hidden]")) {
        const next = group.querySelector("[data-panel]:not([hidden])");
        next.tabIndex = -1;
        next.focus({ preventScroll: true });
        next.scrollIntoView({ block: "nearest" });
      }
    });
  }
}

const diagram = document.querySelector(".cos-art");
diagram.addEventListener("click", () => {
  diagram.closest("[data-switch]").querySelector(".cos-options [aria-pressed=false]").click();
});

const viewer = document.querySelector(".cos-viewer");
const viewport = viewer.querySelector("div");
for (const link of document.querySelectorAll(".cos-shot, .cos-lab figure a")) {
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const image = link.querySelector("img").cloneNode();
    image.loading = "eager";
    viewport.replaceChildren(image);
    viewer.querySelector("a").href = link.href;
    viewer.showModal();
    viewport.scrollLeft = (viewport.scrollWidth - viewport.clientWidth) / 2;
    viewport.scrollTop = (viewport.scrollHeight - viewport.clientHeight) / 3;
  });
}
viewer.addEventListener("click", (event) => {
  if (event.target === viewer) viewer.close();
});

const film = document.querySelector("#video-guide");
const clip = film.querySelector("video");
const moments = film.querySelectorAll("[data-seconds]");
function showMoment(time) {
  for (const moment of moments) {
    const active = Math.abs(Number(moment.dataset.seconds) - time) < 0.15;
    moment.setAttribute("aria-pressed", String(active));
  }
}
clip.addEventListener("timeupdate", () => showMoment(clip.currentTime));
for (const moment of moments) {
  moment.addEventListener("click", () => {
    clip.pause();
    clip.currentTime = Number(moment.dataset.seconds);
    showMoment(clip.currentTime);
  });
}
