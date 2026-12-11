/* ==========================================================================
   AL-MUTTAQIN SANCTUARY MONOLITH V3.0 — INTERACTIVE ENGINE
   Cinema Chapter Dock · 6-Pillar Switcher · Ambient Lantern · Contact Modal
   ========================================================================== */
(function () {
  'use strict';

  var PILLAR = document.documentElement.getAttribute('data-pillar') || 'induk';
  var BASE_ECO = 'https://ahmadizzuddinalqosam.github.io/Al-Muttaqin-Family-Ecosystem/';
  var BASE_KIDS = 'https://ahmadizzuddinalqosam.github.io/al-muttaqin-kids/';
  var BASE_ROOT = 'https://ahmadizzuddinalqosam.github.io/';

  var PILLARS = [
    { id: 'induk', name: 'Portal Induk', desc: 'Satu Rumah, Lima Pilar', url: BASE_ECO },
    { id: 'kids', name: 'Al-Muttaqin Kids', desc: 'PAUD–SD · 18 Buku & 4 Game', url: BASE_KIDS },
    { id: 'brothers', name: 'Brothers', desc: 'Remaja Putra & Pemuda', url: BASE_ECO + 'al-muttaqin-brothers.html' },
    { id: 'sisters', name: 'Sisters', desc: 'Remaja Putri · Zero Face', url: BASE_ECO + 'al-muttaqin-sisters.html' },
    { id: 'mothers', name: 'Mothers (Ummahat)', desc: 'Kaum Ibu · Zero Face', url: BASE_ECO + 'al-muttaqin-mothers.html' },
    { id: 'fathers', name: 'Fathers (Rijalul)', desc: 'Bapak Senior & Sesepuh', url: BASE_ECO + 'al-muttaqin-fathers.html' }
  ];

  var PILLAR_LABEL = {
    induk: 'Portal Induk',
    kids: 'Kids',
    brothers: 'Brothers',
    sisters: 'Sisters',
    mothers: 'Mothers',
    fathers: 'Fathers'
  }[PILLAR] || 'Al-Muttaqin';

  function init() {
    // 1. Scroll Progress Hairline & Ambient Lantern
    var prog = document.createElement('div');
    prog.id = 'sm-progress';
    document.body.appendChild(prog);

    var lantern = document.createElement('div');
    lantern.id = 'sm-lantern';
    document.body.appendChild(lantern);

    window.addEventListener('scroll', function () {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
      prog.style.width = pct.toFixed(2) + '%';
    }, { passive: true });

    window.addEventListener('pointermove', function (e) {
      lantern.style.setProperty('--lx', e.clientX + 'px');
      lantern.style.setProperty('--ly', e.clientY + 'px');
    }, { passive: true });

    // 2. Architectural Section Chapter Numbering + Kinetic Reveal
    var sections = Array.prototype.slice.call(document.querySelectorAll('section[id]'));
    var chapters = [];
    sections.forEach(function (sec, idx) {
      var heading = sec.querySelector('h1, h2');
      var title = heading ? heading.textContent.replace(/\s+/g, ' ').trim() : sec.id.replace(/[-_]/g, ' ');
      if (title.length > 42) title = title.slice(0, 40) + '...';
      var num = (idx + 1 < 10 ? '0' : '') + (idx + 1);
      chapters.push({ id: sec.id, num: num, title: title });

      if (idx > 0) {
        sec.classList.add('sm-reveal');
        var container = sec.querySelector('.container') || sec;
        if (container && !container.querySelector('.sm-chapter-tag')) {
          var tag = document.createElement('div');
          tag.className = 'sm-chapter-tag';
          tag.textContent = num + ' // ' + PILLAR_LABEL.toUpperCase();
          container.insertBefore(tag, container.firstChild);
        }
      }
    });

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('sm-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.04 });
      document.querySelectorAll('.sm-reveal').forEach(function (el) { io.observe(el); });
    } else {
      document.querySelectorAll('.sm-reveal').forEach(function (el) { el.classList.add('sm-in'); });
    }

    // 3. Floating Bottom Cinema Chapter Dock + Drawer
    var drawer = document.createElement('div');
    drawer.id = 'sm-drawer';
    drawer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(drawer);

    function renderDrawer(mode) {
      if (mode === 'pillars') {
        var html = '<div class="sm-drawer-title">Ekosistem Al-Muttaqin · 6 Portal</div><div class="sm-pillar-grid">';
        PILLARS.forEach(function (p) {
          html += '<a class="sm-pillar-link' + (p.id === PILLAR ? ' active' : '') + '" href="' + p.url + '">' +
            '<strong>' + p.name + '</strong><span>' + p.desc + '</span></a>';
        });
        html += '</div><a class="sm-chapter-link" href="' + BASE_ROOT + '"><b>↗</b><span>Kembali ke Arah Pulang (Ahmad Izzuddin Al Qosam, S.H.)</span></a>';
        drawer.innerHTML = html;
      } else {
        var cHtml = '<div class="sm-drawer-title">Navigasi Bab · ' + PILLAR_LABEL + '</div><div class="sm-chapter-list">';
        chapters.forEach(function (c) {
          cHtml += '<a class="sm-chapter-link" href="#' + c.id + '"><b>' + c.num + '</b><span>' + c.title + '</span></a>';
        });
        cHtml += '</div>';
        drawer.innerHTML = cHtml;
        drawer.querySelectorAll('a[href^="#"]').forEach(function (a) {
          a.addEventListener('click', function () { closeDrawer(); });
        });
      }
    }

    var activeDrawerMode = null;
    function closeDrawer() {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      activeDrawerMode = null;
    }
    function toggleDrawer(mode) {
      if (activeDrawerMode === mode && drawer.classList.contains('open')) {
        closeDrawer();
        return;
      }
      renderDrawer(mode);
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      activeDrawerMode = mode;
    }

    var dock = document.createElement('nav');
    dock.id = 'sm-dock';
    dock.setAttribute('aria-label', 'Navigasi Cepat Ekosistem Al-Muttaqin');
    dock.innerHTML =
      '<button type="button" class="sm-dock-btn" data-act="pillars"><span class="sm-dock-dot"></span>' + PILLAR_LABEL + ' ▾</button>' +
      '<span class="sm-dock-sep"></span>' +
      '<button type="button" class="sm-dock-btn" data-act="chapters">Bab</button>' +
      '<span class="sm-dock-sep"></span>' +
      '<button type="button" class="sm-dock-btn primary" data-act="contact">Kontak</button>';
    document.body.appendChild(dock);

    dock.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-act]');
      if (!btn) return;
      var act = btn.getAttribute('data-act');
      if (act === 'pillars' || act === 'chapters') toggleDrawer(act);
      if (act === 'contact') { closeDrawer(); openContact(); }
    });

    document.addEventListener('click', function (e) {
      if (drawer.classList.contains('open') && !drawer.contains(e.target) && !dock.contains(e.target)) {
        closeDrawer();
      }
    });

    // 4. Multi-Option Contact Modal (Zero Dead mailto:)
    var waMsg = encodeURIComponent("Assalamu'alaikum, saya ingin bertanya terkait " + PILLAR_LABEL + " Majelis Ta'lim Al Muttaqin.");
    var mailSub = encodeURIComponent("Pertanyaan — " + PILLAR_LABEL + " Majelis Ta'lim Al Muttaqin");
    var backdrop = document.createElement('div');
    backdrop.id = 'sm-contact-backdrop';
    backdrop.innerHTML =
      '<div id="sm-contact-modal" role="dialog" aria-modal="true" aria-label="Pilih Jalur Kontak">' +
      '<h3>Pilih Jalur Kontak</h3>' +
      '<p>Sekretariat Majelis Ta\'lim Al Muttaqin — Rawa Buaya RT 05/RW 02, Cengkareng, Jakarta Barat.</p>' +
      '<div class="sm-contact-opts">' +
      '<a class="sm-contact-opt wa-top" href="https://wa.me/6285171108518?text=' + waMsg + '" target="_blank" rel="noopener"><span>WhatsApp Sekretariat (Tercepat)</span><span>↗</span></a>' +
      '<a class="sm-contact-opt" href="https://mail.google.com/mail/?view=cm&fs=1&to=mushollahalmuttaqin05@gmail.com&su=' + mailSub + '" target="_blank" rel="noopener"><span>Gmail Web Compose</span><span>↗</span></a>' +
      '<a class="sm-contact-opt" href="https://www.instagram.com/majelisalmuttaqin05" target="_blank" rel="noopener"><span>DM Instagram @majelisalmuttaqin05</span><span>↗</span></a>' +
      '<a class="sm-contact-opt" href="https://www.youtube.com/@MajelisAlMuttaqin05" target="_blank" rel="noopener"><span>YouTube @MajelisAlMuttaqin05</span><span>↗</span></a>' +
      '<button type="button" class="sm-contact-opt" id="sm-copy-email"><span>Salin Email: mushollahalmuttaqin05@gmail.com</span><span id="sm-copy-state">Salin</span></button>' +
      '</div>' +
      '<button type="button" class="sm-contact-close" id="sm-contact-close">Tutup</button>' +
      '</div>';
    document.body.appendChild(backdrop);

    function openContact() { backdrop.classList.add('open'); }
    function closeContact() { backdrop.classList.remove('open'); }

    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop || e.target.id === 'sm-contact-close') closeContact();
    });

    var copyBtn = document.getElementById('sm-copy-email');
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        var st = document.getElementById('sm-copy-state');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText('mushollahalmuttaqin05@gmail.com').then(function () {
            if (st) st.textContent = 'Tersalin ✓';
            setTimeout(function () { if (st) st.textContent = 'Salin'; }, 2000);
          });
        }
      });
    }

    // Intercept any raw mailto: links cleanly
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[href^="mailto:"]');
      if (a) {
        e.preventDefault();
        openContact();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
