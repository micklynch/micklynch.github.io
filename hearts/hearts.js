(function () {
    'use strict';
    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }
    document.getElementById('year').textContent = new Date().getFullYear();
    document.getElementById('heart-list').innerHTML = (window.HEARTS || []).map(function (h) {
        return '<article class="generation"><div class="film">' +
            '<video src="' + esc(h.film) + '" poster="' + esc(h.poster) + '" aria-label="Beating heart built by ' + esc(h.model) + '" muted loop playsinline preload="none"></video>' +
            '<button type="button" class="pause">Play</button></div>' +
            '<div><h3>' + esc(h.model) + '</h3><p class="when">' + esc(h.when) + '</p><p>' + esc(h.text) + '</p>' +
            '<div class="row">' + (h.links || [{ label: 'Open this heart', url: h.page }]).map(function (l) {
                return '<a class="btn' + (l.solid ? ' solid' : '') + '" href="' + esc(l.url) + '">' + esc(l.label) + '</a>';
            }).join('') + '</div></div></article>';
    }).join('');
})();
