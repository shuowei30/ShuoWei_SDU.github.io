// Keep the historical Busuanzi site counter. Only send the canonical public
// address, with no query, fragment, referrer, cookies or browser identifier.
(async () => {
  const counter = document.getElementById('visitors');
  const url = document.querySelector('link[rel="canonical"]').href;
  if (!counter || location.origin !== new URL(url).origin ||
      navigator.doNotTrack === '1' || navigator.globalPrivacyControl) return;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5500);
  try {
    const response = await fetch('https://cdn.busuanzi.cc/api.php', {
      method: 'POST',
      body: JSON.stringify({ url, referrer: '' }),
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller.signal
    });
    if (!response.ok) return;
    const count = Number((await response.json()).busuanzi_site_uv);
    if (!Number.isSafeInteger(count) || count <= 0) return;
    counter.querySelector('strong').textContent = count.toLocaleString('en-US');
    counter.hidden = false;
  } catch {
    // Leave the counter hidden if unavailable or blocked.
  } finally {
    clearTimeout(timeout);
  }
})();
