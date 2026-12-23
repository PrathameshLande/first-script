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

// Cursor stays the browser's normal default everywhere (no override, no
// shape changes). The only added effect is a thin reading-guide line
// that glides under whatever paragraph the mouse is over. Only on a
// real mouse (never touch), and skipped entirely under reduced motion.
function wireCustomCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var line = document.createElement('div');
  line.className = 'cx-line';
  document.body.appendChild(line);

  var mx = window.innerWidth / 2, my = window.innerHeight / 2, ly = my;
  var overPara = null;

  function onMove(e) {
    mx = e.clientX; my = e.clientY;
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

// Click-to-define terms: wraps each .term element with a small tooltip
// built from its data-def attribute. Click/tap toggles it open; clicking
// anywhere else, or another term, closes it. Works the same on touch and
// desktop, so it doesn't rely on hover.
function wireGlossaryTerms() {
  var terms = document.querySelectorAll('.term');
  terms.forEach(function (el) {
    if (el.dataset.wired) return;
    el.dataset.wired = '1';
    var def = el.dataset.def || '';
    var tip = document.createElement('span');
    tip.className = 'term-tip';
    tip.textContent = def;
    el.appendChild(tip);
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      var wasOpen = tip.classList.contains('is-open');
      terms.forEach(function (t) {
        var otherTip = t.querySelector('.term-tip');
        if (otherTip) otherTip.classList.remove('is-open');
      });
      if (!wasOpen) tip.classList.add('is-open');
    });
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
    });
  });
  document.addEventListener('click', function () {
    terms.forEach(function (t) {
      var tip = t.querySelector('.term-tip');
      if (tip) tip.classList.remove('is-open');
    });
  });
}

