// Michael Lynch — site behaviour (index.html)

(function () {
    'use strict';

    var root = document.documentElement;
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var projects = window.PROJECTS || [];

    function esc(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    }

    // ---------- Theme toggle ----------
    var toggle = document.querySelector('.theme-toggle');
    if (toggle) {
        toggle.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            root.setAttribute('data-theme', next);
            try { localStorage.setItem('theme', next); } catch (e) {}
        });
    }

    // ---------- Nav border on scroll ----------
    var nav = document.querySelector('.nav');
    function onScroll() { if (nav) nav.classList.toggle('scrolled', window.scrollY > 8); }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ---------- Footer year ----------
    var yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // ---------- Email reveal (obfuscated so scrapers don't harvest it) ----------
    var emailBtn = document.getElementById('email-link');
    var emailText = document.getElementById('email-text');
    if (emailBtn && emailText) {
        emailBtn.addEventListener('click', function () {
            var email = 'michael.lynch' + '@' + 'outlook' + '.' + 'com';
            if (emailText.textContent === email) { window.location.href = 'mailto:' + email; return; }
            emailText.textContent = email;
        });
    }

    // ---------- Hero word rotator ----------
    var rot = document.querySelector('.rotator');
    if (rot && !reduced) {
        var words = rot.getAttribute('data-words').split('|');
        var i = 0;
        setInterval(function () {
            rot.classList.add('out');
            setTimeout(function () {
                i = (i + 1) % words.length;
                rot.textContent = words[i];
                rot.classList.remove('out');
            }, 350);
        }, 2600);
    }

    var ext = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
    var play = '<span class="play" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span>';

    // ---------- Projects: cards + filters ----------
    var list = document.getElementById('project-list');
    var filters = document.getElementById('filters');

    function media(p) {
        if (p.video) {
            return '<button type="button" class="frame video" data-video="' + esc(p.video) + '" aria-label="Play ' + esc(p.title) + ' video">' +
                (p.image ? '<img src="' + esc(p.image) + '" alt="" loading="lazy">' : '') + play + '</button>';
        }
        return '<div class="frame">' + (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' : '') + '</div>';
    }

    if (list) {
        list.innerHTML = projects.map(function (p) {
            return '<article class="project reveal" id="' + esc(p.id) + '" data-kind="' + esc(p.kind) + '">' +
                media(p) +
                '<div class="body"><span class="kind">' + esc(p.kind) + '</span><h3>' + esc(p.title) + '</h3>' +
                '<p>' + esc(p.summary) + '</p>' +
                '<div class="tags">' + (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
                '<div class="plinks">' + (p.links || []).map(function (l) {
                    return '<a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) + ext + '</a>';
                }).join('') + '</div>' +
                '</div></article>';
        }).join('');

        // Cards are rendered after load, so honour a #project-id link by hand
        var target = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
        if (target && target.classList.contains('project')) {
            target.classList.add('in');
            var jump = function () { target.scrollIntoView({ block: 'start', behavior: 'instant' }); };
            jump();
            // Web fonts and images can reflow the page above the card; jump again once they settle.
            if (document.fonts && document.fonts.ready) document.fonts.ready.then(jump);
            window.addEventListener('load', jump, { once: true });
        }

        // Click-to-play: swap the poster for the YouTube player in place
        list.addEventListener('click', function (e) {
            var btn = e.target.closest('.frame.video');
            if (!btn) return;
            var src = btn.getAttribute('data-video');
            var wrap = document.createElement('div');
            wrap.className = 'frame playing';
            wrap.innerHTML = '<iframe src="' + esc(src + (src.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1&rel=0') + '" title="' + esc(btn.getAttribute('aria-label').replace(/^Play /, '')) + '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
            btn.replaceWith(wrap);
        });

        if (filters) {
            var kinds = ['All'];
            projects.forEach(function (p) { if (kinds.indexOf(p.kind) < 0) kinds.push(p.kind); });
            filters.innerHTML = kinds.map(function (k, idx) {
                var n = k === 'All' ? projects.length : projects.filter(function (p) { return p.kind === k; }).length;
                return '<button type="button" class="chip" data-kind="' + esc(k) + '" aria-pressed="' + (idx === 0) + '">' + esc(k) + '<span class="count">' + n + '</span></button>';
            }).join('');

            filters.addEventListener('click', function (e) {
                var chip = e.target.closest('.chip');
                if (!chip) return;
                var kind = chip.getAttribute('data-kind');
                filters.querySelectorAll('.chip').forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
                var shown = 0;
                list.querySelectorAll('.project').forEach(function (card) {
                    var match = kind === 'All' || card.getAttribute('data-kind') === kind;
                    card.classList.remove('enter');
                    card.classList.toggle('hide', !match);
                    if (match && !reduced) {
                        void card.offsetWidth; // restart animation
                        card.style.animationDelay = (shown++ * 50) + 'ms';
                        card.classList.add('enter');
                    }
                });
            });
        }
    }

    // ---------- Scroll reveal ----------
    var items = document.querySelectorAll('.reveal');
    if (reduced || !('IntersectionObserver' in window)) {
        items.forEach(function (el) { el.classList.add('in'); });
        return;
    }
    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, i) {
            if (!entry.isIntersecting) return;
            var el = entry.target;
            setTimeout(function () { el.classList.add('in'); }, i * 70);
            io.unobserve(el);
        });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
})();
