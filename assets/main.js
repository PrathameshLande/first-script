/* First Script — shared page behavior.
   Small, plain helpers. No framework: each page wires these up itself
   in its own inline script, so the whole site stays easy to read end to end. */

// Highlights the matching nav link as each named section scrolls through
// the middle of the viewport.
function wireScrollspy(sectionIds) {
  var navLinks = {};
  document.querySelectorAll('.nav-link[href^="#"]').forEach(function (a) {
    navLinks[a.getAttribute('href').slice(1)] = a;
  });
  if (!('IntersectionObserver' in window)) return;
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var link = navLinks[entry.target.id];
      if (link && entry.isIntersecting) {
        Object.values(navLinks).forEach(function (l) { l.classList.remove('active'); });
        link.classList.add('active');
      }
    });
  }, { threshold: 0, rootMargin: '-45% 0px -50% 0px' });
  sectionIds.forEach(function (id) {
    var el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

// A custom cursor: one fixed black arrow glyph that tracks the pointer
// 1:1 (no lag, no shape or size changes over links/buttons/text — it
// never swaps to a hand or an I-beam). The native cursor is hidden
// everywhere so this arrow is the only one shown. Over a paragraph, a
// soft line glides along underneath it, in step with the pointer, as a
// reading guide. Only on a real mouse (never touch), and skipped
// entirely under reduced motion (native cursor shows instead).
function wireCustomCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.body.classList.add('has-cursor-fx');

  var arrow = document.createElement('div');
  arrow.className = 'cx-arrow';
  arrow.innerHTML = '<svg width="26" height="26" viewBox="0 0 26 26" xmlns="http://www.w3.org/2000/svg">' +
    '<path d="M3 2.5 L3 20.5 L7.8 16.2 L11.2 23.5 L14.4 22 L11 14.8 L18.5 14.8 Z" ' +
    'fill="#0B0B0B" stroke="#ffffff" stroke-width="1.4" stroke-linejoin="round"/></svg>';
  document.body.appendChild(arrow);

  var line = document.createElement('div');
  line.className = 'cx-line';
  document.body.appendChild(line);

  var mx = window.innerWidth / 2, my = window.innerHeight / 2, ly = my;
  var overPara = null;

  function onMove(e) {
    mx = e.clientX; my = e.clientY;
    arrow.style.left = mx + 'px';
    arrow.style.top = my + 'px';
    arrow.classList.add('is-visible');
    var p = e.target.closest('p');
    if (p) {
      overPara = p;
      var r = p.getBoundingClientRect();
      line.style.left = r.left + 'px';
      line.style.width = r.width + 'px';
      line.classList.add('is-visible');
    } else {
      overPara = null;
      line.classList.remove('is-visible');
    }
  }
  document.addEventListener('mousemove', onMove);
  document.addEventListener('mouseleave', function () {
    arrow.classList.remove('is-visible');
    line.classList.remove('is-visible');
  });

  (function tick() {
    if (overPara) {
      ly += (my - ly) * 0.3;
      line.style.top = ly + 'px';
    } else {
      ly = my;
    }
    requestAnimationFrame(tick);
  })();
}

// A single-open accordion group: clicking a row toggles its panel and
// closes any other open row in the same group. Height animates via the
// CSS grid-template-rows trick (0fr <-> 1fr), no JS measuring needed.
function wireAccordionGroup(groupSelector) {
  var rows = document.querySelectorAll(groupSelector);
  rows.forEach(function (row) {
    var btn = row.querySelector('.row-btn, .row-btn-flat');
    var panel = row.querySelector('.accordion-panel');
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
      var isOpen = btn.classList.contains('is-open');
      rows.forEach(function (r) {
        var b = r.querySelector('.row-btn, .row-btn-flat');
        var p = r.querySelector('.accordion-panel');
        if (b && p) { b.classList.remove('is-open'); p.classList.remove('is-open'); }
      });
      if (!isOpen) { btn.classList.add('is-open'); panel.classList.add('is-open'); }
    });
  });
}

