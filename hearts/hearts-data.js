/* ============================================================
   Hearts, newest first. To add one, put its HTML file in this
   folder, a film and a still in media/, and copy an object below.

     model   AI model that built it
     when    month and year
     text    what is different about this one
     page    the interactive heart, relative to this folder
     links   optional, instead of one button for page: a list of { label, url, solid }
     film    short silent .mp4 of it beating (square, white background)
     poster  a still from that film
   ============================================================ */

window.HEARTS = [
    {
        model: 'Opus 5.6',
        when: 'December 2026',
        text: 'Built as one solid volume, so the walls, fat and vessels join up without gaps. Slice it anywhere and the cut shows muscle, chambers and valves that open and close. The Three.js version is the one to compare with the others. The second has the same controls, with the tissue and lighting made in Blender.',
        page: 'opus5.6.html',
        links: [{ label: 'Open the Three.js heart', url: 'opus5.6.html' }, { label: 'Open the Blender heart', url: 'opus5.6-blender.html', solid: true }],
        film: 'media/opus-5-6.mp4',
        poster: 'media/opus-5-6.jpg'
    },
    {
        model: 'Fable 5.2',
        when: 'November 2026',
        text: 'Muscle fibres, fat and branching coronary arteries. Slice it open and the chambers are modelled inside too.',
        page: '../fable5.2.html',
        film: 'media/fable-5-2.mp4',
        poster: 'media/fable-5-2.jpg'
    },
    {
        model: 'Kimi K3',
        when: 'July 2026',
        text: 'A barrel of muscle with separate atria and vessels set on top. The fat sits in round lumps, and everything is close to the same red.',
        page: 'kimi-k3.html',
        film: 'media/kimi-k3.mp4',
        poster: 'media/kimi-k3.jpg'
    },
    {
        model: 'GLM 5.2',
        when: 'June 2026',
        text: 'Long and narrow, with ventricles that end in separate points and a band of fat around the top of them. They shorten and twist as they squeeze.',
        page: 'glm5.2-v2.html',
        film: 'media/glm-5-2-v2.mp4',
        poster: 'media/glm-5-2-v2.jpg'
    },
    {
        model: 'Gemini 3.1 Pro',
        when: 'June 2026',
        text: 'A cone with a ring around it, in about 100 lines of code. It pulses, but there are no chambers, vessels or controls.',
        page: 'gemini-3.1-pro.html',
        film: 'media/gemini-3-1-pro.mp4',
        poster: 'media/gemini-3-1-pro.jpg'
    },
    {
        model: 'Qwen 3.7',
        when: 'June 2026',
        text: 'Smooth, glossy ovals for the chambers, with pale patches showing through on one side. The great vessels are plain tubes.',
        page: 'qwen3.7.html',
        film: 'media/qwen-3-7.mp4',
        poster: 'media/qwen-3-7.jpg'
    },
    {
        model: 'Gemini 3.5 Flash',
        when: 'June 2026',
        text: 'Deeply grooved muscle in bright pink, with blue and white vessels. The ventricles are open at the top like a bowl, so the atria sit loosely above them.',
        page: 'gemini-3.5-flash.html',
        film: 'media/gemini-3-5-flash.mp4',
        poster: 'media/gemini-3-5-flash.jpg'
    },
    {
        model: 'Fable 5',
        when: 'June 2026',
        text: 'Made in one shot in an evening. The shape is simple, but it beats, turns and slices.',
        page: '../heart.html',
        film: 'media/fable-5.mp4',
        poster: 'media/fable-5.jpg'
    }
];
