/* Set this to the site's GA4 web data stream measurement ID, e.g. G-XXXXXXXXXX. */
(() => {
  const measurementId = 'G-9YJBQLJK8V';
  if (!/^G-[A-Z0-9]+$/.test(measurementId) || !/^https?:$/.test(location.protocol)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // GA4 sends one page_view automatically for this ordinary page load.
  window.gtag('config', measurementId);

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.appendChild(script);

  const projectMeta = document.querySelector('meta[name="analytics-project-id"]');
  const projectMatch = location.pathname.match(/\/projects\/([^/]+)/);
  const projectId = (projectMeta && projectMeta.content.trim()) || (projectMatch && projectMatch[1]) || '';
  document.addEventListener('click', (event) => {
    const link = event.target.closest && event.target.closest('a[data-resource-type][data-resource-id]');
    if (!link || !['download', 'repository', 'dataset', 'demo'].includes(link.dataset.resourceType)) return;
    window.gtag('event', 'resource_click', {
      project_id: projectId,
      resource_type: link.dataset.resourceType,
      resource_id: link.dataset.resourceId,
      resource_location: link.dataset.resourceLocation || 'resources',
      transport_type: 'beacon'
    });
  });
})();
