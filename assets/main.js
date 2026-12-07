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

// A small custom cursor: a solid dot that tracks the pointer exactly, and
// a ring that eases toward it and grows over anything clickable. The
// browser's own cursor stays on everywhere else — this never hides it,
// so reading and selecting text works exactly as normal. Over a paragraph,
// a soft line glides along underneath, in step with the pointer, as a
// reading guide. Only on a real mouse (never touch), and skipped entirely
// under reduced motion.
function wireCustomCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.body.classList.add('has-cursor-fx');
  var dot = document.createElement('div');
  dot.className = 'cx-dot is-visible';
  var ring = document.createElement('div');
  ring.className = 'cx-ring is-visible';
  var line = document.createElement('div');
  line.className = 'cx-line';
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  document.body.appendChild(line);

  // Start centered rather than at the top-left corner, then jump to the
  // real pointer position the instant we see one.
  var mx = window.innerWidth / 2, my = window.innerHeight / 2, rx = mx, ry = my, ly = my;
  dot.style.left = mx + 'px'; dot.style.top = my + 'px';
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';

  var overPara = null;

  function onMove(e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px'; dot.style.top = my + 'px';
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
  window.addEventListener('mousemove', onMove);
  document.addEventListener('mouseleave', function () {
    dot.classList.remove('is-visible'); ring.classList.remove('is-visible'); line.classList.remove('is-visible');
  });
  document.addEventListener('mouseenter', function () {
    dot.classList.add('is-visible'); ring.classList.add('is-visible');
  });

  (function tick() {
    rx += (mx - rx) * 0.2;
    ry += (my - ry) * 0.2;
    ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
    if (overPara) {
      ly += (my - ly) * 0.3;
      line.style.top = ly + 'px';
    } else {
      ly = my;
    }
    requestAnimationFrame(tick);
  })();

  var targets = 'a, button, .case-block:not(.case-block-soon), .acc-row, .tab-btn, .toggle-btn, .row-btn, .row-btn-flat';
  document.addEventListener('mouseover', function (e) {
    if (e.target.closest(targets)) ring.classList.add('is-active');
  });
  document.addEventListener('mouseout', function (e) {
    if (e.target.closest(targets)) ring.classList.remove('is-active');
  });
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

