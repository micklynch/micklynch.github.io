// Michael Lynch — site behaviour (index.html, projects.html)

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

    var arrow = '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

    // ---------- Home: featured rows ----------
    var featured = document.getElementById('featured');
    if (featured) {
        featured.innerHTML = projects.filter(function (p) { return p.featured; }).map(function (p) {
            return '<a class="row reveal" href="projects.html#' + esc(p.id) + '">' +
                '<div class="thumb">' + (p.image ? '<img src="' + esc(p.image) + '" alt="" loading="lazy">' : '') + '</div>' +
                '<div><span class="kind">' + esc(p.kind) + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.summary) + '</p></div>' +
                arrow + '</a>';
        }).join('');
    }

    // ---------- Projects page: grid, filters, detail ----------
    var grid = document.getElementById('grid');
    var filters = document.getElementById('filters');
    var dialog = document.getElementById('detail');

    if (grid) {
        grid.innerHTML = projects.map(function (p) {
            return '<button type="button" class="card reveal" data-id="' + esc(p.id) + '" data-kind="' + esc(p.kind) + '">' +
                '<div class="thumb">' + (p.image ? '<img src="' + esc(p.image) + '" alt="" loading="lazy">' : '') + '</div>' +
                '<div class="body"><span class="kind">' + esc(p.kind) + '</span><h3>' + esc(p.title) + '</h3>' +
                '<p>' + esc(p.summary) + '</p>' +
                '<div class="tags">' + (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
                '</div></button>';
        }).join('');

        // Filter chips built from the data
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
            grid.querySelectorAll('.card').forEach(function (card) {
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

        // Detail dialog
        function openDetail(id, push) {
            var p = projects.filter(function (x) { return x.id === id; })[0];
            if (!p || !dialog) return;
            document.getElementById('detail-kind').textContent = p.kind;
            document.getElementById('detail-title').textContent = p.title;
            document.getElementById('detail-media').innerHTML = p.video
                ? '<iframe src="' + esc(p.video) + '" title="' + esc(p.title) + ' video" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>'
                : (p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '">' : '');
            document.getElementById('detail-body').innerHTML =
                '<p>' + esc(p.summary) + '</p>' + (p.details ? '<p style="margin-top:.8rem">' + esc(p.details) + '</p>' : '');
            document.getElementById('detail-tags').innerHTML = (p.tags || []).map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('');
            document.getElementById('detail-links').innerHTML = (p.links || []).map(function (l) {
                return '<a class="btn" href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.label) +
                    ' <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg></a>';
            }).join('');
            if (push) history.replaceState(null, '', '#' + id);
            if (!dialog.open) dialog.showModal();
        }

        grid.addEventListener('click', function (e) {
            var card = e.target.closest('.card');
            if (card) openDetail(card.getAttribute('data-id'), true);
        });

        if (dialog) {
            dialog.addEventListener('click', function (e) {
                if (e.target === dialog || e.target.hasAttribute('data-close')) dialog.close();
            });
            dialog.addEventListener('close', function () {
                document.getElementById('detail-media').innerHTML = ''; // stop any video
                history.replaceState(null, '', location.pathname);
            });
        }

        if (location.hash.length > 1) openDetail(decodeURIComponent(location.hash.slice(1)), false);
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
