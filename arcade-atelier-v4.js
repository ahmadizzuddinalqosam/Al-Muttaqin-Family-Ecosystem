/* ==========================================================================
   AL-MUTTAQIN ARCADE ATELIER V4.0 — CONSOLE SWITCHER & FOCUS ENGINE
   ========================================================================== */
(function () {
  'use strict';

  var GAME = document.documentElement.getAttribute('data-game') || 'v1';
  var GAMES = [
    { id: 'v1', label: 'V1', title: 'Jejak Kebaikan Kampung', url: 'https://ahmadizzuddinalqosam.github.io/Game-Jejak-Kisah-Kampung-Al-Muttaqin/' },
    { id: 'v2', label: 'V2', title: 'Petualangan Kampung', url: 'https://ahmadizzuddinalqosam.github.io/Game-al-muttaqin-kids-V2/' },
    { id: 'v3', label: 'V3 3D', title: 'Full 3D Super Hub', url: 'https://ahmadizzuddinalqosam.github.io/Game-Al-Muttaqin-Kids-V3/' },
    { id: 'v4', label: 'V4 3D', title: 'Heartopia 3D', url: 'https://ahmadizzuddinalqosam.github.io/Game-Al-Muttaqin-Kids-V4/' }
  ];

  function init() {
    if (document.getElementById('aa-dock')) return;

    var dock = document.createElement('nav');
    dock.id = 'aa-dock';
    dock.setAttribute('aria-label', 'Arcade Switcher Al-Muttaqin Kids');

    var html = '<a class="aa-pill" href="https://ahmadizzuddinalqosam.github.io/al-muttaqin-kids/" title="Portal Al-Muttaqin Kids">Kids</a><span class="aa-sep"></span>';
    GAMES.forEach(function (g) {
      html += '<a class="aa-pill' + (g.id === GAME ? ' active' : '') + '" href="' + g.url + '" title="' + g.title + '">' + g.label + '</a>';
    });
    html += '<span class="aa-sep"></span><button type="button" class="aa-pill" id="aa-fs-btn" title="Layar Penuh">⛶</button>';
    dock.innerHTML = html;
    document.body.appendChild(dock);

    var fsBtn = document.getElementById('aa-fs-btn');
    if (fsBtn) {
      fsBtn.addEventListener('click', function () {
        if (!document.fullscreenElement) {
          var el = document.documentElement;
          if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
        } else if (document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        }
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
