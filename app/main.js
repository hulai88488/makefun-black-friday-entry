// Black Friday Deal Finder 2026. Reads the deals in data.js and renders a
// searchable, filterable board. No network: every byte it shows is in its own files.
import { deals } from './data.js';

var app = document.getElementById('deals');
var state = { q: '', category: 'all', store: 'all', minoff: 0, sort: 'discount' };

var usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
function fmtUsd(n) {
  return usd.format(n);
}
function discount(d) {
  return Math.round((1 - d.price / d.was) * 100);
}
function saving(d) {
  return Math.round((d.was - d.price) * 100) / 100;
}
function checkedLabel(iso) {
  // "2026-11-28T13:00:00Z" -> "Nov 28, 2026, 1:00 PM UTC"
  var dt = new Date(iso);
  if (isNaN(dt.getTime())) return iso;
  return dt.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', timeZoneName: 'short', timeZone: 'UTC' });
}

function el(tag, attrs) {
  var node = document.createElement(tag);
  if (attrs) {
    Object.keys(attrs).forEach(function (k) {
      if (k === 'class') node.className = attrs[k];
      else if (k === 'text') node.textContent = attrs[k];
      else if (k === 'html') node.innerHTML = attrs[k];
      else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== null && attrs[k] !== undefined) node.setAttribute(k, attrs[k]);
    });
  }
  for (var i = 2; i < arguments.length; i++) {
    var child = arguments[i];
    if (child === null || child === undefined) continue;
    if (Array.isArray(child)) child.forEach(function (c) { if (c) node.appendChild(c); });
    else if (typeof child === 'string') node.appendChild(document.createTextNode(child));
    else node.appendChild(child);
  }
  return node;
}

function signalBadge(signal) {
  var cls = signal === 'lowest ever' ? 'lowest' : signal === 'deep cut' ? 'deep' : 'solid';
  return el('span', { class: 'badge ' + cls, text: signal });
}

function card(d) {
  var off = discount(d);
  var save = saving(d);
  return el('article', { class: 'card' },
    el('div', { class: 'card-top' },
      el('h3', { text: d.title }),
      signalBadge(d.signal)
    ),
    el('div', { class: 'meta' },
      el('b', { text: d.store }), ' · ', d.category
    ),
    el('div', { class: 'prices' },
      el('span', { class: 'price', text: fmtUsd(d.price) }),
      el('span', { class: 'was', text: fmtUsd(d.was) }),
      el('span', { class: 'off', text: off + '% off' })
    ),
    el('div', { class: 'save', text: 'You save ' + fmtUsd(save) }),
    el('p', { class: 'note', text: d.note }),
    el('div', { class: 'foot' },
      el('a', { class: 'shop', href: d.url, target: '_blank', rel: 'noopener noreferrer', text: 'See it at ' + d.store + ' ↗' }),
      el('span', { class: 'checked', text: 'Checked ' + checkedLabel(d.checked) + ' · ' + d.source })
    )
  );
}

function filtered() {
  var q = state.q.trim().toLowerCase();
  var list = deals.filter(function (d) {
    if (state.category !== 'all' && d.category !== state.category) return false;
    if (state.store !== 'all' && d.store !== state.store) return false;
    if (discount(d) < state.minoff) return false;
    if (!q) return true;
    var hay = [d.title, d.store, d.category, d.signal, d.note].join(' ').toLowerCase();
    return hay.indexOf(q) >= 0;
  });
  var key = state.sort;
  return list.slice().sort(function (a, b) {
    if (key === 'saving') return saving(b) - saving(a) || discount(b) - discount(a);
    if (key === 'price-asc') return a.price - b.price;
    if (key === 'price-desc') return b.price - a.price;
    if (key === 'name') return a.title < b.title ? -1 : a.title > b.title ? 1 : 0;
    return discount(b) - discount(a) || saving(b) - saving(a);
  });
}

function render() {
  var list = filtered();
  app.textContent = '';
  document.getElementById('count').textContent = list.length + (list.length === 1 ? ' deal' : ' deals');
  if (list.length === 0) {
    app.appendChild(el('div', { class: 'empty' },
      el('h2', { text: 'No deal matches that filter' }),
      el('p', { text: 'Clear the search or loosen a filter to see the board again.' }),
      el('button', { type: 'button', text: 'Clear filters', onclick: clearFilters })
    ));
    return;
  }
  list.forEach(function (d) { app.appendChild(card(d)); });
}

function clearFilters() {
  state.q = '';
  state.category = 'all';
  state.store = 'all';
  state.minoff = 0;
  document.getElementById('q').value = '';
  document.getElementById('category').value = 'all';
  document.getElementById('store').value = 'all';
  document.getElementById('minoff').value = '0';
  render();
}

function fillSelect(id, values, allLabel) {
  var sel = document.getElementById(id);
  sel.appendChild(el('option', { value: 'all', text: allLabel }));
  values.forEach(function (v) {
    sel.appendChild(el('option', { value: v, text: v }));
  });
}

function init() {
  var categories = Array.from(new Set(deals.map(function (d) { return d.category; }))).sort();
  var stores = Array.from(new Set(deals.map(function (d) { return d.store; }))).sort();
  fillSelect('category', categories, 'All categories');
  fillSelect('store', stores, 'All stores');

  // The lede's facts, computed from the board itself so they can never drift.
  var deep = deals.filter(function (d) { return discount(d) >= 50; }).length;
  var lowest = deals.filter(function (d) { return d.signal === 'lowest ever'; }).length;
  var biggest = Math.max.apply(null, deals.map(saving));
  document.getElementById('fact-deep').textContent = String(deep);
  document.getElementById('fact-lowest').textContent = String(lowest);
  document.getElementById('fact-biggest').textContent = fmtUsd(biggest);
  document.getElementById('fact-stores').textContent = String(stores.length);
  document.getElementById('deal-count').textContent = String(deals.length);

  document.getElementById('q').addEventListener('input', function (e) { state.q = e.target.value; render(); });
  document.getElementById('category').addEventListener('change', function (e) { state.category = e.target.value; render(); });
  document.getElementById('store').addEventListener('change', function (e) { state.store = e.target.value; render(); });
  document.getElementById('minoff').addEventListener('change', function (e) { state.minoff = parseInt(e.target.value, 10) || 0; render(); });
  document.getElementById('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });

  document.getElementById('app').setAttribute('aria-busy', 'false');
  render();
}

init();
