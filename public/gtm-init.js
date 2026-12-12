window.dataLayer = window.dataLayer || [];
window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
window.gtag = function () {
  window.dataLayer.push(arguments);
};
window.gtag('js', new Date());

var gtmScript = document.createElement('script');
gtmScript.async = true;
gtmScript.src = 'https://www.googletagmanager.com/gtm.js?id=GTM-TWXTPWRH';
document.head.appendChild(gtmScript);
