/* Habilitación progresiva de la aplicación web. */
(() => {
    const ROOT = `${location.origin}/`;
    const url = path => new URL(path.replace(/^\//, ''), ROOT).href;

    const activarPWA = () => {
        if (!document.querySelector('link[rel="manifest"]')) {
            const manifest = document.createElement('link');
            manifest.rel = 'manifest';
            manifest.href = url('/manifest.json');
            document.head.append(manifest);
        }
        const hostLocal = ['localhost', '127.0.0.1', '::1'].includes(location.hostname);
        const pruebaLocal = hostLocal && new URLSearchParams(location.search).get('eco-sw-test') === '1';
        if ('serviceWorker' in navigator && (location.protocol === 'https:' || pruebaLocal)) {
            navigator.serviceWorker.register(url('/service-worker.js'), { scope: '/' }).catch(() => {});
        }
    };

    document.addEventListener('DOMContentLoaded', activarPWA);
})();
