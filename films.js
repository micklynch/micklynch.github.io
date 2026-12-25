// Silent looping films (project cards and the hearts page):
// play while on screen, with a Pause button, and stay still for reduced motion.
(function () {
    'use strict';
    var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('video[muted]').forEach(function (v) {
        var button = v.closest('.figure, .film').querySelector('.pause');
        var stopped = still;   // true once the visitor (or their settings) says no
        v.muted = true;
        function label() { button.textContent = v.paused ? 'Play' : 'Pause'; }
        v.addEventListener('play', label);
        v.addEventListener('pause', label);
        button.addEventListener('click', function () {
            stopped = !v.paused;
            if (v.paused) v.play(); else v.pause();
        });
        new IntersectionObserver(function (entries) {
            var seen = entries[entries.length - 1].isIntersecting;
            if (seen && !stopped) v.play().catch(function () {});
            else if (!seen) v.pause();
        }, { threshold: 0.35 }).observe(v);
    });
})();
