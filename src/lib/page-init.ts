export function onPageLoad(setup: (_signal: AbortSignal) => void): void {
  let controller: AbortController | null = null;

  document.addEventListener('astro:page-load', () => {
    controller?.abort();
    controller = new AbortController();
    setup(controller.signal);
  });

  document.addEventListener('astro:before-swap', () => controller?.abort());
}
