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
  function cityLabel(city, country) {
    var name = String(city || '').trim();
    if (!name || /^unknown$/i.test(name)) return '';
    return name + (country ? ', ' + countryName(country) : '');
  }
  function fetchTimeout(url, options, ms) {
    var controller = new AbortController();
    var timer = window.setTimeout(function () { controller.abort(); }, ms || 6000);
    options = options || {};
    options.signal = controller.signal;
    return fetch(url, options).finally(function () { window.clearTimeout(timer); });
  }
  function get(path, auth, token) {
    var headers = { accept: 'application/json' };
    if (auth) { headers['x-umami-share-token'] = token; headers['x-umami-share-context'] = '1'; }
    return fetchTimeout(api + path, { headers: headers }, 8000).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }
  function geocode(city, country) {
    var name = String(city || '').trim();
    if (!name || /^unknown$/i.test(name)) return Promise.resolve(null);
    var key = 'visitor-geocode:' + country + ':' + name;
    try {
      var cached = localStorage.getItem(key);
      if (cached) return Promise.resolve(JSON.parse(cached));
    } catch (e) {}
    var url = 'https://geocoding-api.open-meteo.com/v1/search?name=' +
      encodeURIComponent(name) + '&count=5&language=en&format=json';
    return fetchTimeout(url, {}, 4000).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
      var results = (data && data.results) || [];
      var match = results.filter(function (r) { return r.country_code === country; })[0] || results[0];
      if (!match) return null;
      var place = { latitude: match.latitude, longitude: match.longitude };
      try { localStorage.setItem(key, JSON.stringify(place)); } catch (e) {}
      return place;
    }).catch(function () { return null; });
  }
  function buildPoints(cities, countries, centroids) {
    var byCode = {}, byName = {};
    centroids.forEach(function (c) {
      byCode[String(c.code).toUpperCase()] = c;
      byName[String(c.name).toLowerCase()] = c;
    });
    var tasks = cities.length ? cities.slice(0, 30).map(function (c) {
      var count = Number(c.y) || 0;
      var label = cityLabel(c.x, c.country) || countryName(c.country);
      return geocode(c.x, c.country).then(function (place) {
        if (place) return { lat: place.latitude, lng: place.longitude, count: count, label: label };
        var fallback = byCode[String(c.country || '').toUpperCase()];
        return fallback ? { lat: fallback.lat, lng: fallback.lng, count: count, label: label } : null;
      });
    }) : countries.map(function (c) {
      var place = byCode[String(c.x || '').toUpperCase()] || byName[String(c.x || '').toLowerCase()];
      return Promise.resolve(place ? { lat: place.lat, lng: place.lng, count: Number(c.y) || 0, label: countryName(c.x) } : null);
    });
    if (cities.length) {
      var cityCountries = {};
      cities.forEach(function (c) { cityCountries[String(c.country || '').toUpperCase()] = true; });
      countries.forEach(function (c) {
        var code = String(c.x || '').toUpperCase();
        if (cityCountries[code]) return;
        var place = byCode[code] || byName[String(c.x || '').toLowerCase()];
        if (place) tasks.push(Promise.resolve({ lat: place.lat, lng: place.lng, count: Number(c.y) || 0, label: countryName(c.x) }));
      });
    }
    return Promise.all(tasks).then(function (points) { return points.filter(Boolean); });
  }
  function setText(name, value) {
    var el = root.querySelector('[data-home-kpi="' + name + '"]');
    if (el) el.textContent = value;
  }
  function render(points, stats, countries) {
    setText('pageviews', number.format(stats.pageviews || 0));
    setText('visitors', number.format(stats.visitors || 0));
    setText('countries', number.format(countries.length));
    var dots = root.querySelector('[data-home-visitor-dots]');
    var empty = root.querySelector('[data-home-map-empty]');
    if (!dots) return;
    dots.textContent = '';
    var max = 1;
    points.forEach(function (p) { max = Math.max(max, p.count || 0); });
    points.forEach(function (p) {
      var dot = document.createElement('span');
      dot.className = 'visitor-dot';
      dot.style.left = ((p.lng + 180) / 360 * 100).toFixed(3) + '%';
      dot.style.top = ((90 - p.lat) / 180 * 100).toFixed(3) + '%';
      dot.style.setProperty('--dot-size', (8 + Math.round(14 * Math.sqrt((p.count || 0) / max))) + 'px');
      dot.title = p.label + ': ' + number.format(p.count || 0) + ' visitors';
      dots.appendChild(dot);
    });
    if (empty) empty.hidden = points.length > 0;
  }
  function start() {
  get('/share/' + encodeURIComponent(shareId), false).then(function (share) {
    var token = share.token;
    websiteId = (share.websiteIds && share.websiteIds[0]) || websiteId;
    var end = Date.now();
    var start = end - 30 * 86400000;
    var qs = '?startAt=' + start + '&endAt=' + end;
    return Promise.all([
      get('/websites/' + websiteId + '/stats' + qs, true, token),
      get('/websites/' + websiteId + '/metrics' + qs + '&type=country&limit=50', true, token),
      get('/websites/' + websiteId + '/metrics' + qs + '&type=city&limit=50', true, token),
      fetch(centroidsUrl).then(function (r) { return r.json(); })
    ]);
  }).then(function (results) {
    var stats = results[0] || {};
    var countries = results[1] || [];
    setText('pageviews', number.format(stats.pageviews || 0));
    setText('visitors', number.format(stats.visitors || 0));
    setText('countries', number.format(countries.length));
    return buildPoints(results[2] || [], countries, results[3] || []).then(function (points) {
      render(points, stats, countries);
    });
  }).catch(function (err) { console.error('[home-visitors]', err); });
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) {
        observer.disconnect();
        start();
      }
    }, { rootMargin: '300px' });
    observer.observe(root);
  } else {
    start();
  }
})();
