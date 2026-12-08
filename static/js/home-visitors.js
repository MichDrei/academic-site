(function () {
  var root = document.querySelector('[data-home-visitors]');
  if (!root) return;
  var api = root.getAttribute('data-api') || 'https://gateway-us.umami.is/api';
  var shareId = root.getAttribute('data-share-id');
  var websiteId = root.getAttribute('data-website-id');
  var centroidsUrl = root.getAttribute('data-centroids');
  var number = new Intl.NumberFormat('en-US');
  var regionNames = null;
  try { regionNames = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) {}
  function countryName(code) {
    var key = String(code || '').toUpperCase();
    if (regionNames && /^[A-Z]{2}$/.test(key)) {
      try { return regionNames.of(key) || key; } catch (e) {}
    }
    return String(code || 'Unknown');
  }
  function get(path, auth, token) {
    var headers = { accept: 'application/json' };
    if (auth) { headers['x-umami-share-token'] = token; headers['x-umami-share-context'] = '1'; }
    return fetch(api + path, { headers: headers }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function setText(name, value) {
    var el = root.querySelector('[data-home-kpi="' + name + '"]');
    if (el) el.textContent = value;
  }
  function render(stats, countries, centroids) {
    setText('pageviews', number.format(stats.pageviews || 0));
    setText('visitors', number.format(stats.visitors || 0));
    setText('countries', number.format(countries.length));
    var dots = root.querySelector('[data-home-visitor-dots]');
    var empty = root.querySelector('[data-home-map-empty]');
    if (!dots) return;
    dots.textContent = '';
    var byCode = {}, byName = {};
    centroids.forEach(function (c) {
      byCode[String(c.code).toUpperCase()] = c;
      byName[String(c.name).toLowerCase()] = c;
    });
    var max = 1;
    countries.forEach(function (c) { max = Math.max(max, Number(c.y) || 0); });
    var count = 0;
    countries.forEach(function (c) {
      var place = byCode[String(c.x || '').toUpperCase()] || byName[String(c.x || '').toLowerCase()];
      if (!place) return;
      var dot = document.createElement('span');
      dot.className = 'visitor-dot';
      dot.style.left = ((place.lng + 180) / 360 * 100).toFixed(3) + '%';
      dot.style.top = ((90 - place.lat) / 180 * 100).toFixed(3) + '%';
      dot.style.setProperty('--dot-size', (8 + Math.round(14 * Math.sqrt((Number(c.y) || 0) / max))) + 'px');
      dot.title = countryName(c.x) + ': ' + number.format(c.y || 0) + ' visitors';
      dots.appendChild(dot);
      count++;
    });
    if (empty) empty.hidden = count > 0;
  }
  get('/share/' + encodeURIComponent(shareId), false).then(function (share) {
    var token = share.token;
    websiteId = (share.websiteIds && share.websiteIds[0]) || websiteId;
    var end = Date.now();
    var start = end - 30 * 86400000;
    var qs = '?startAt=' + start + '&endAt=' + end;
    return Promise.all([
      get('/websites/' + websiteId + '/stats' + qs, true, token),
      get('/websites/' + websiteId + '/metrics' + qs + '&type=country&limit=50', true, token),
      fetch(centroidsUrl).then(function (r) { return r.json(); })
    ]);
  }).then(function (results) {
    render(results[0] || {}, results[1] || [], results[2] || []);
  }).catch(function (err) {
    console.error('[home-visitors]', err);
  });
})();
