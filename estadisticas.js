(() => {
    'use strict';
    const measurement = document.querySelector('meta[name="eco-estadisticas"]')?.content;
    if (!measurement) return;
    const canonical = document.querySelector('link[rel="canonical"]');
    const publicSite = canonical && new URL(canonical.href).origin === location.origin;

    const preference = 'ecoselva-estadisticas';
    const disabled = 'ga-disable-' + measurement;
    const scriptUrl = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurement);
    let active = false;
    let loaded = false;

    const readPreference = () => {
        try { return localStorage.getItem(preference) === 'si'; }
        catch { return false; }
    };

    function startMeasurement() {
        if (loaded) return;
        const locationForReport = new URL(window.location.pathname, window.location.origin);
        window.dataLayer = window.dataLayer || [];
        function gtag() { window.dataLayer.push(arguments); }
        gtag('js', new Date());
        gtag('config', measurement, {
            send_page_view: false,
            allow_google_signals: false,
            allow_ad_personalization_signals: false,
            page_location: locationForReport.href,
            page_referrer: ''
        });
        gtag('event', 'page_view', { page_location: locationForReport.href, page_referrer: '' });

        const script = document.createElement('script');
        script.async = true;
        script.src = scriptUrl;
        script.referrerPolicy = 'no-referrer';
        document.head.append(script);
        loaded = true;
    }

    const container = document.querySelector('[data-eco-estadisticas-control]');
    const button = container ? document.createElement('button') : null;
    const status = container ? document.createElement('p') : null;

    function update(enabled) {
        active = enabled;
        window[disabled] = !enabled;
        if (enabled && publicSite) startMeasurement();
        if (button) button.textContent = enabled ? 'Desactivar estadísticas' : 'Activar estadísticas';
    }

    if (container && !publicSite) {
        container.textContent = 'Las estadísticas permanecen desactivadas en la vista local.';
    } else if (button && status) {
        button.type = 'button';
        button.className = 'eco-button';
        status.setAttribute('role', 'status');
        container.append(button, status);

        button.addEventListener('click', () => {
            const allow = !active;
            try {
                localStorage.setItem(preference, allow ? 'si' : 'no');
            } catch {
                status.textContent = 'El navegador impidió guardar la preferencia.';
                return;
            }
            update(allow);
            status.textContent = allow ? 'Estadísticas activadas en este navegador.' : 'Estadísticas desactivadas en este navegador.';
        });
    }

    window.addEventListener('storage', event => {
        if (event.key === preference || event.key === null) update(readPreference());
    });
    update(readPreference());
})();
