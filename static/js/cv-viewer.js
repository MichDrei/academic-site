/* CV preview powered by PDF.js — renders the actual PDF pages as canvases so
   the page works on mobile browsers without a native PDF plugin. */
import * as pdfjsLib from "../pdfjs/pdf.min.js";

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  "../pdfjs/pdf.worker.min.js",
  import.meta.url
).href;

const root = document.querySelector("[data-cv-viewer]");
if (root) {
  const pdfUrl = root.getAttribute("data-pdf");
  const pagesEl = root.querySelector("[data-cv-pages]");
  const statusEl = root.querySelector("[data-cv-status]");
  const fallbackEl = root.querySelector("[data-cv-error]");
  const base = new URL("../pdfjs/", import.meta.url).href;

  const fail = (message) => {
    if (statusEl) statusEl.hidden = true;
    if (fallbackEl) {
      fallbackEl.hidden = false;
      const msg = fallbackEl.querySelector("[data-cv-error-message]");
      if (msg && message) msg.textContent = message;
    }
  };

  try {
    const task = pdfjsLib.getDocument({
      url: pdfUrl,
      cMapUrl: base + "cmaps/",
      cMapPacked: true,
      standardFontDataUrl: base + "standard_fonts/",
    });
    const pdf = await task.promise;
    if (statusEl) statusEl.textContent = `${pdf.numPages} page${pdf.numPages > 1 ? "s" : ""}`;

    const width = Math.min(root.clientWidth || 900, 920);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    for (let n = 1; n <= pdf.numPages; n++) {
      const page = await pdf.getPage(n);
      const unscaled = page.getViewport({ scale: 1 });
      const scale = width / unscaled.width;
      const viewport = page.getViewport({ scale: scale * dpr });

      const wrap = document.createElement("div");
      wrap.className = "cv-page";
      const canvas = document.createElement("canvas");
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      canvas.style.width = "100%";
      canvas.style.height = "auto";
      canvas.setAttribute("aria-label", `CV page ${n} of ${pdf.numPages}`);
      wrap.appendChild(canvas);
      pagesEl.appendChild(wrap);

      await page.render({
        canvasContext: canvas.getContext("2d", { alpha: false }),
        viewport,
      }).promise;
    }
    if (statusEl) statusEl.hidden = true;
    root.classList.add("is-ready");
  } catch (err) {
    console.error(err);
    fail("The inline preview could not be loaded.");
  }
}
