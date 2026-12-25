/* ============================================================
   Hearts, newest first. To add one, put its HTML file in this
   folder, a film and a still in media/, and copy an object below.

     model   AI model that built it
     when    month and year
     text    what is different about this one
     page    the interactive heart, relative to this folder
     film    short silent .mp4 of it beating (square, white background)
     poster  a still from that film
   ============================================================ */

window.HEARTS = [
    {
        model: 'Fable 5.2',
        when: 'November 2026',
        text: 'Muscle fibres, fat and branching coronary arteries. Slice it open and the chambers are modelled inside too.',
        page: '../fable5.2.html',
        film: 'media/fable-5-2.mp4',
        poster: 'media/fable-5-2.jpg'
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
