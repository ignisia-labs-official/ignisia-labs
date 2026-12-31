/*
 * Offline test helpers for the browser console.
 * Use only on a test build. Do not ship this file to production.
 * These helpers inspect state. The reset helper deletes caches and is opt-in.
 */

window.ignisiaOffline = (() => {
  const formatBytes = (bytes) => {
    if (typeof bytes !== 'number') return 'unknown';
    const units = ['B', 'KB', 'MB', 'GB'];
    let value = bytes;
    let unit = 0;
    while (value >= 1024 && unit < units.length - 1) {
      value /= 1024;
      unit += 1;
    }
    return `${value.toFixed(1)} ${units[unit]}`;
  };

  async function cacheReport() {
    if (!('caches' in window)) {
      return { supported: false, caches: [] };
    }
    const names = await caches.keys();
    const cachesReport = [];
    for (const name of names) {
      const cache = await caches.open(name);
      const keys = await cache.keys();
      cachesReport.push({
        name,
        entries: keys.length,
        urls: keys.map((request) => new URL(request.url).pathname),
      });
    }
    return { supported: true, caches: cachesReport };
  }

  async function storageReport() {
    if (!navigator.storage || !navigator.storage.estimate) {
      return { supported: false, note: 'Storage estimate is not available in this browser.' };
    }
    const { usage, quota } = await navigator.storage.estimate();
    const percent = quota ? Math.round((usage / quota) * 10000) / 100 : null;
    return {
      supported: true,
      usage,
      usageLabel: formatBytes(usage),
      quota,
      quotaLabel: formatBytes(quota),
      percentUsed: percent,
    };
  }

  async function persisted() {
    if (!navigator.storage || !navigator.storage.persisted) return 'unsupported';
    return navigator.storage.persisted();
  }

  async function workerReport() {
    if (!('serviceWorker' in navigator)) return { supported: false };
    const registration = await navigator.serviceWorker.getRegistration();
    if (!registration) return { supported: true, registered: false };
    return {
      supported: true,
      registered: true,
      scope: registration.scope,
      installing: Boolean(registration.installing),
      waiting: Boolean(registration.waiting),
      active: Boolean(registration.active),
      backgroundSync: 'sync' in registration,
    };
  }

  async function indexDbReport() {
    if (!('indexedDB' in window) || !indexedDB.databases) {
      return { supported: false, note: 'indexedDB.databases() is not available in this browser.' };
    }
    const databases = await indexedDB.databases();
    return { supported: true, databases };
  }

  async function offlineReport() {
    const report = {
      onlineHint: navigator.onLine,
      note: 'navigator.onLine is only a hint. A true value does not prove the server is reachable.',
      worker: await workerReport(),
      caches: await cacheReport(),
      storage: await storageReport(),
      persisted: await persisted(),
      databases: await indexDbReport(),
    };
    console.log('Offline report', report);
    return report;
  }

  async function probe(url = '/') {
    const started = performance.now();
    try {
      const response = await fetch(url, { cache: 'no-store' });
      return {
        url,
        ok: response.ok,
        status: response.status,
        milliseconds: Math.round(performance.now() - started),
      };
    } catch (error) {
      return {
        url,
        ok: false,
        error: String(error),
        milliseconds: Math.round(performance.now() - started),
      };
    }
  }

  async function resetLocalAppData() {
    const confirmed = window.confirm(
      'Delete all Cache Storage entries and unregister service workers for this origin? This is for test builds only.'
    );
    if (!confirmed) return { cancelled: true };
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames.map((name) => caches.delete(name)));
    if ('serviceWorker' in navigator) {
      const registrations = await navigator.serviceWorker.getRegistrations();
      await Promise.all(registrations.map((registration) => registration.unregister()));
    }
    return { cancelled: false, deletedCaches: cacheNames.length };
  }

  return {
    offlineReport,
    cacheReport,
    storageReport,
    workerReport,
    indexDbReport,
    probe,
    resetLocalAppData,
  };
})();

/* Example console use:
 *
 * await ignisiaOffline.offlineReport();
 * await ignisiaOffline.probe('/api/health');
 * await ignisiaOffline.resetLocalAppData();
 *
 * Go offline in DevTools or enable airplane mode on a phone before probing.
 */
