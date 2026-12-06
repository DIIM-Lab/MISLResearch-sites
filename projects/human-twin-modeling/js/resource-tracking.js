/* Resource interactions are sent only when a GA4 measurement ID is configured. */
(function () {
  const meta = document.querySelector('meta[name="analytics-measurement-id"]');
  const measurementId = meta ? meta.content.trim() : '';
  if (!/^G-[A-Z0-9]+$/.test(measurementId) || !/^https?:$/.test(location.protocol)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.appendChild(script);

  document.addEventListener('click', function (event) {
    const link = event.target.closest('a[data-resource-type][data-resource-id]');
    if (!link || !['download', 'repository', 'dataset', 'demo'].includes(link.dataset.resourceType)) return;
    window.gtag('event', 'resource_click', {
      project_id: 'human-twin-modeling',
      resource_type: link.dataset.resourceType,
      resource_id: link.dataset.resourceId,
      resource_location: link.dataset.resourceLocation || 'resources',
      transport_type: 'beacon'
    });
  });
})();
