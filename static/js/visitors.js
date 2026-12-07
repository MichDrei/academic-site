(function () {
  var root = document.querySelector('[data-visitor-log]');
  if (!root) return;

  var api = root.getAttribute('data-api') || 'https://gateway-us.umami.is/api';
  var shareId = root.getAttribute('data-share-id');
  var websiteId = root.getAttribute('data-website-id');
  var centroidsUrl = root.getAttribute('data-centroids');
  var days = 30;
  var token = '';
  var number = new Intl.NumberFormat('en-US');
  var regionNames = null;
  try { regionNames = new Intl.DisplayNames(['en'], { type: 'region' }); } catch (e) {}

  function q(sel) { return root.querySelector(sel); }
  function text(sel, value) { var el = q(sel); if (el) el.textContent = value; }
  function countryName(code) {
    var key = String(code || '').toUpperCase();
    if (regionNames && /^[A-Z]{2}$/.test(key)) {
      try { return regionNames.of(key) || key; } catch (e) {}
    }
    return String(code || 'Unknown');
  }
  function dateLabel(ms) {
    return new Date(ms).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }
  function apiGet(path, auth) {
    var headers = { accept: 'application/json' };
    if (auth) {
      headers['x-umami-share-token'] = token;
      headers['x-umami-share-context'] = '1';
    }
    return fetch(api + path, { headers: headers }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return res.json();
    });
  }

  function setRangeLabel() {
    text('[data-range-label]', 'Last ' + days + ' days');
  }

  function setKpis(stats, countries) {
    text('[data-kpi="pageviews"]', number.format(stats.pageviews || 0));
    text('[data-kpi="visitors"]', number.format(stats.visitors || 0));
    text('[data-kpi="visits"]', number.format(stats.visits || 0));
    text('[data-kpi="countries"]', number.format(countries.length));
  }

  function renderMap(countries, centroids) {
    var dots = q('[data-visitor-dots]');
    var empty = q('[data-map-empty]');
    if (!dots) return;
    dots.textContent = '';
    var byCode = {};
    var byName = {};
    centroids.forEach(function (c) {
      byCode[String(c.code).toUpperCase()] = c;
      byName[String(c.name).toLowerCase()] = c;
    });
    var max = 1;
    countries.forEach(function (c) { max = Math.max(max, Number(c.y) || 0); });
    var placed = 0;
    countries.forEach(function (c) {
      var key = String(c.x || '').toUpperCase();
      var place = byCode[key] || byName[String(c.x || '').toLowerCase()];
      if (!place) return;
      var size = 8 + Math.round(14 * Math.sqrt((Number(c.y) || 0) / max));
      var dot = document.createElement('span');
      dot.className = 'visitor-dot';
      dot.style.left = ((place.lng + 180) / 360 * 100).toFixed(3) + '%';
      dot.style.top = ((90 - place.lat) / 180 * 100).toFixed(3) + '%';
      dot.style.setProperty('--dot-size', size + 'px');
      dot.title = countryName(c.x) + ': ' + number.format(c.y || 0) + ' visitors';
      dots.appendChild(dot);
      placed++;
    });
    if (empty) empty.hidden = placed > 0;
  }

  function renderTable(container, rows, labelFn, valueLabel) {
    if (!container) return;
    container.textContent = '';
    if (!rows.length) {
      var p = document.createElement('p');
      p.className = 'visitor-table-empty';
      p.textContent = 'No data in this period.';
      container.appendChild(p);
      return;
    }
    var max = 1;
    rows.forEach(function (r) { max = Math.max(max, Number(r.y) || 0); });
    rows.forEach(function (r) {
      var row = document.createElement('div');
      row.className = 'visitor-table-row';
      var label = document.createElement('span');
      label.className = 'visitor-table-label';
      label.textContent = labelFn(r.x);
      var value = document.createElement('span');
      value.className = 'visitor-table-value';
      value.textContent = number.format(r.y || 0);
      var bar = document.createElement('span');
      bar.className = 'visitor-table-bar';
      bar.style.width = Math.max(2, (Number(r.y) || 0) / max * 100) + '%';
      row.appendChild(label);
      row.appendChild(value);
      row.appendChild(bar);
      row.title = label.textContent + ' — ' + value.textContent + ' ' + valueLabel;
      container.appendChild(row);
    });
  }

  function renderChart(series) {
    var svg = q('[data-visitor-chart]');
    var empty = q('[data-chart-empty]');
    if (!svg) return;
    var data = (series && series.pageviews) || [];
    svg.textContent = '';
    if (!data.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    var W = 640, H = 200, padL = 8, padR = 8, padT = 16, padB = 26;
    var max = 1;
    data.forEach(function (d) { max = Math.max(max, Number(d.y) || 0); });
    var innerW = W - padL - padR;
    var innerH = H - padT - padB;
    var step = data.length > 1 ? innerW / (data.length - 1) : 0;
    var points = data.map(function (d, i) {
      return [padL + i * step, padT + innerH - ((Number(d.y) || 0) / max) * innerH];
    });
    var line = points.map(function (p) { return (p[0].toFixed(1) + ',' + p[1].toFixed(1)); }).join(' ');
    var area = 'M' + padL + ',' + (padT + innerH) + ' L' + line.replace(/ /g, ' L') + ' L' + (padL + innerW) + ',' + (padT + innerH) + ' Z';
    var grid = '';
    for (var i = 0; i <= 3; i++) {
      var y = padT + (innerH / 3) * i;
      grid += '<line x1="' + padL + '" y1="' + y + '" x2="' + (W - padR) + '" y2="' + y + '" class="visitor-chart-grid"/>';
    }
    svg.innerHTML = grid +
      '<path class="visitor-chart-area" d="' + area + '"/>' +
      '<polyline class="visitor-chart-line" points="' + line + '"/>' +
      '<text class="visitor-chart-label" x="' + padL + '" y="' + (H - 6) + '">' + dateLabel(data[0].x) + '</text>' +
      '<text class="visitor-chart-label" x="' + (W - padR) + '" y="' + (H - 6) + '" text-anchor="end">' + dateLabel(data[data.length - 1].x) + '</text>';
  }

  function refresh() {
    setRangeLabel();
    var end = Date.now();
    var start = end - days * 86400000;
    var qs = '?startAt=' + start + '&endAt=' + end;
    var base = '/websites/' + websiteId;
    Promise.all([
      apiGet(base + '/stats' + qs, true),
      apiGet(base + '/metrics' + qs + '&type=country&limit=50', true),
      apiGet(base + '/metrics' + qs + '&type=path&limit=10', true),
      apiGet(base + '/pageviews' + qs + '&unit=day&timezone=Asia%2FShanghai', true),
      fetch(centroidsUrl).then(function (r) { return r.json(); })
    ]).then(function (results) {
      var stats = results[0] || {};
      var countries = results[1] || [];
      var pages = results[2] || [];
      var series = results[3] || {};
      var centroids = results[4] || [];
      setKpis(stats, countries);
      renderMap(countries, centroids);
      renderTable(q('[data-country-table]'), countries.slice(0, 8), countryName, 'visitors');
      renderTable(q('[data-page-table]'), pages, function (path) {
        return String(path || '/').replace(/^\/academic-site(?=\/|$)/, '') || '/';
      }, 'views');
      renderChart(series);
      text('[data-visitor-updated]', 'Updated ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
      root.classList.remove('is-loading');
    }).catch(function (err) {
      root.classList.add('is-error');
      var error = q('[data-visitor-error]');
      if (error) error.hidden = false;
      text('[data-visitor-updated]', 'Analytics unavailable');
      console.error('[visitor-log]', err);
    });
  }

  apiGet('/share/' + encodeURIComponent(shareId), false).then(function (share) {
    token = share.token;
    websiteId = (share.websiteIds && share.websiteIds[0]) || websiteId;
    root.querySelectorAll('[data-range]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        days = Number(btn.getAttribute('data-range')) || 30;
        root.querySelectorAll('[data-range]').forEach(function (b) { b.classList.toggle('is-active', b === btn); });
        refresh();
      });
    });
    refresh();
  }).catch(function (err) {
    var error = q('[data-visitor-error]');
    if (error) error.hidden = false;
    text('[data-visitor-updated]', 'Analytics unavailable');
    console.error('[visitor-log]', err);
  });
})();
