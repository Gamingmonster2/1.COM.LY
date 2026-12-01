(function () {
  var script = document.currentScript;
  if (!script) return;

  var origin = script.src.replace(/\/embed\.js.*$/, '');
  var theme = script.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  var limit = Math.min(12, Math.max(1, parseInt(script.getAttribute('data-limit'), 10) || 5));
  var title = script.getAttribute('data-title') || 'أسماء الله الحسنى';
  var rtl = script.getAttribute('data-rtl') !== '0';
  var height = parseInt(script.getAttribute('data-height'), 10) || 240;

  var src = origin + '/embed-preview?theme=' + encodeURIComponent(theme) +
    '&limit=' + limit +
    '&title=' + encodeURIComponent(title) +
    '&rtl=' + (rtl ? '1' : '0');

  var targetId = script.getAttribute('data-target') || 'asma-allah-widget';
  var target = document.getElementById(targetId);
  if (!target) {
    target = document.createElement('div');
    script.parentNode.insertBefore(target, script);
  }

  var iframe = document.createElement('iframe');
  iframe.src = src;
  iframe.title = title;
  iframe.width = '100%';
  iframe.height = String(height);
  iframe.loading = 'lazy';
  iframe.referrerPolicy = 'no-referrer-when-downgrade';
  iframe.style.border = '0';
  iframe.style.borderRadius = '16px';
  iframe.style.direction = rtl ? 'rtl' : 'ltr';
  iframe.style.maxWidth = '100%';

  var fallback = document.createElement('a');
  fallback.href = origin + '/';
  fallback.textContent = 'افتح أسماء الله الحسنى على 1.com.ly';
  fallback.style.display = 'block';
  fallback.style.marginTop = '6px';
  fallback.style.fontSize = '11px';

  target.appendChild(iframe);
  target.appendChild(fallback);
})();
