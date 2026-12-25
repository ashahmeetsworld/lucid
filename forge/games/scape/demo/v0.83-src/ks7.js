
// ks7.js: he is never left standing there with nothing on the screen (Ashah, 25 Dec: "you just can't move at all and there's nothing on screen").
// The cause: a speech box closes when the boy is more than 46 px from whoever is speaking (and in the haven, whenever the speaker isn't one of the townsfolk), but the
// conversation behind it kept running, so he stayed frozen until every unseen line had been entered through. Now the box, with its Enter sign, stays for as long as a
// conversation is waiting; and if he is ever inside something solid, holding an arrow key puts him on the nearest open ground.
{ const c0 = talkClose; talkClose = function () { if (!convo) c0(); }; }
{ const s0 = convoStep; convoStep = function (rdt) { if (convo) { const L = convo.lines[convo.i]; if (L && !talk.on) { talkOpen(L[1], L[0]); talkEl.classList.toggle('voice', L[0] === 'voice'); }
    if (!cut && !(cardDim > .01) && !(blackout > .01)) document.body.classList.remove('carding'); } return s0(rdt); }; }
const STUCK87 = {t: 0};
{ const u0 = update; update = function (rdt) { u0(rdt); const held = keys.up || keys.down || keys.left || keys.right;
    if (!held || cut || convo || pending || hero.down || hero.dodge || HOLD17.on || CARRY.on || X39.busy || X39.sit || X39.lie || V37b.busy || X8.busy || free(hero.x, hero.y)) { STUCK87.t = 0; return; }
    STUCK87.t += rdt; if (STUCK87.t > .3) { STUCK87.t = 0; unstick(); } }; }
