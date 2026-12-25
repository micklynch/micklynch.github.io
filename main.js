// Michael Lynch: site behaviour (index.html)

(function () {
    'use strict';

    var projects = window.PROJECTS || [];
    var list = document.getElementById('project-list');
    var filters = document.getElementById('filters');

    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    function link(url, label, extra) {
        return '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"' + (extra || '') + '>' + esc(label) + '</a>';
    }

    document.getElementById('year').textContent = new Date().getFullYear();

    // ---------- Email reveal (obfuscated so scrapers don't harvest it) ----------
    var emailBtn = document.getElementById('email-link');
    emailBtn.addEventListener('click', function () {
        var email = 'michael.lynch' + '@' + 'outlook' + '.' + 'com';
        if (emailBtn.textContent === email) { window.location.href = 'mailto:' + email; return; }
        emailBtn.textContent = email;
    });

    // ---------- Projects ----------
    function figure(p) {
        if (!p.image) return '';
        var alt = esc(p.alt || p.title);
        if (/\.mp4$/.test(p.image)) {
            var film = '<video src="' + esc(p.image) + '" poster="' + esc(p.poster || '') + '" aria-label="' + alt + '" muted loop playsinline preload="none"></video>';
            return (p.imageUrl ? '<a href="' + esc(p.imageUrl) + '">' + film + '</a>' : film) +
                '<button type="button" class="pause">Play</button>';
        }
        var img = '<img src="' + esc(p.image) + '" alt="' + alt + '">';
        if (!p.still || !(p.video || p.imageUrl)) return img;
        var at = p.playAt ? ' style="--play-at:' + esc(p.playAt) + '"' : '';
        return p.video ?
            '<button type="button" class="play" data-play' + at + ' aria-label="Play video: ' + esc(p.title) + '">' + img + '</button>' :
            '<a class="play" href="' + esc(p.imageUrl) + '" target="_blank" rel="noopener noreferrer"' + at + ' aria-label="Watch video: ' + esc(p.title) + '">' + img + '</a>';
    }

    list.innerHTML = projects.map(function (p) {
        var links = (p.links || []).map(function (l) { return /^https?:/.test(l.url) ? link(l.url, l.label) : '<a href="' + esc(l.url) + '">' + esc(l.label) + '</a>'; });
        // Plays in place; without the script's help the link still opens the video's own page
        if (p.video) links.unshift(link(p.watch || p.video.replace('/embed/', '/watch?v='), 'Watch the video', ' data-video="' + esc(p.video) + '"'));
        return '<article class="project" id="' + esc(p.id) + '" data-kind="' + esc(p.kind) + '">' +
            '<div class="figure"' + (p.lift ? ' style="--lift:' + esc(p.lift) + '"' : '') + '>' + figure(p) + '</div>' +
            '<h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p>' +
            (p.more ? '<details><summary>Read more</summary><p>' + esc(p.more) + '</p></details>' : '') +
            '<p class="meta">' + esc(p.kind) + ': ' + esc((p.tags || []).join(', ')) + '</p>' +
            '<div class="links">' + links.join('') + '</div></article>';
    }).join('');

    function playSrc(url) {
        var parts = url.split('#');
        return parts[0] + '?autoplay=1' + (/vimeo\.com/.test(url) ? '&dnt=1' : '&rel=0') + (parts[1] ? '#' + parts[1] : '');
    }

    list.addEventListener('click', function (e) {
        var a = e.target.closest('a[data-video], [data-play]');
        if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        var card = a.closest('.project');
        var fig = card.querySelector('.figure');
        var url = card.querySelector('a[data-video]').getAttribute('data-video');
        fig.classList.add('playing');
        fig.innerHTML = '<iframe src="' + esc(playSrc(url)) + '" title="' + esc(card.querySelector('h3').textContent) +
            ' video" allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
        fig.scrollIntoView({ block: 'nearest' });
    });

    // Cards are rendered after load, so honour a #project-id link by hand
    var target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && target.classList.contains('project')) {
        var jump = function () { target.scrollIntoView({ block: 'start', behavior: 'instant' }); };
        jump();
        window.addEventListener('load', jump, { once: true });
    }

    // ---------- Filters ----------
    var kinds = ['All'];
    projects.forEach(function (p) { if (kinds.indexOf(p.kind) < 0) kinds.push(p.kind); });
    filters.innerHTML = kinds.map(function (k, i) {
        return '<button type="button" class="chip" data-kind="' + esc(k) + '" aria-pressed="' + (i === 0) + '">' + esc(k) + '</button>';
    }).join('');
    filters.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip');
        if (!chip) return;
        var kind = chip.getAttribute('data-kind');
        filters.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        list.querySelectorAll('.project').forEach(function (card) {
            card.hidden = kind !== 'All' && card.getAttribute('data-kind') !== kind;
        });
    });
})();
