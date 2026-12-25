// ===== LAG FIX 6 · THE HARBOUR'S GROUND, STORED (ranch thread, 25 Dec) =====
// Same as LAG FIX 5, for the port's quay and water (440 x 600, day and night): it was worked out pixel by pixel the first time it came into view, about 1.4 s in one go.
// Taken after water53 with kwground/grab2.js; take it again if the port's walls, boats or water change.
const PGB = {day: null, night: null};
for (const k of ['day', 'night']) { const im = new Image(); im.src = 'data:image/webp;base64,' + document.getElementById('pgb-' + k).textContent.trim(); im.decode().then(() => { PGB[k] = im; }).catch(() => {}); }
{ const b0 = ground47Build; ground47Build = function () { if (!PGB.day || !PGB.night || PGB.day.width !== G47.w || PGB.day.height !== G47.h) return b0.apply(this, arguments);
    const mk = im => { const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; c.getContext('2d').drawImage(im, 0, 0); return c; };
    GCV47 = mk(PGB.day); GCV47.night = mk(PGB.night); PT53.built = GCV47; }; }
