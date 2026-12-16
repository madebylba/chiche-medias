// Scénario commun aux deux essais (2D et 3D) : 6,5 s, 30 images/s.
// 0,0-1,6 s : l'invitée hésite (« … »)
// 1,6-2,3 s : chiche surgit
// 2,3-3,9 s : chiche pointe l'invitée : « Chiche ? »
// 3,9-5,0 s : l'invitée répond « Chiche ! », saute, confettis
// 5,0-6,5 s : chiche se tourne vers toi : « Alors… chiche ? »
window.C = { CORAIL:'#FF6B4A', NUIT:'#1E1633', CREME:'#FBF5EC', SOLEIL:'#FFC93C', LILAS:'#CFC6DD', PEAU:'#F2C4A2' };
window.DUREE = 6.5; window.FPS = 30;
const clamp = x => Math.max(0, Math.min(1, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  outBack: x => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  inOut: x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2,
  out: x => 1 - Math.pow(1 - x, 3),
};
window.lerp = (a, b, k) => a + (b - a) * k;
window.etat = function (t) {
  const s = {};
  // --- l'invitée
  s.gRegard = t < 1.6 ? Math.sin(t * 4.2) : (t < 5.0 ? lerp(Math.sin(1.6 * 4.2), 1, seg(t, 1.6, 1.9)) : lerp(1, 0, seg(t, 5.0, 5.3)));
  s.gExpr = t < 1.9 ? 'doute' : (t < 3.9 ? 'surprise' : 'joie');
  s.gPoints = E.outBack(seg(t, 0.2, 0.5)) * (1 - seg(t, 1.65, 1.85));
  s.gSaut = (t > 3.95 && t < 4.65) ? Math.sin(seg(t, 3.95, 4.65) * Math.PI) : 0;
  s.gBras = seg(t, 3.9, 4.1) * (1 - seg(t, 4.9, 5.2));
  s.gReponse = E.outBack(seg(t, 4.0, 4.3)) * (1 - seg(t, 4.95, 5.15));
  s.gBalance = t < 1.6 ? Math.sin(t * 2.2) * 0.04 : 0;
  // --- chiche
  s.cMontee = E.outBack(seg(t, 1.6, 2.1));
  const sq = seg(t, 1.95, 2.6);
  s.cEcrase = (t > 1.95 && t < 2.6) ? Math.sin(sq * Math.PI * 2) * 0.10 * (1 - sq) : 0;
  s.cExpr = t < 2.3 ? 'surpris' : (t < 4.0 ? 'malice' : (t < 5.2 ? 'joie' : 'malice'));
  s.cPointe = E.outBack(seg(t, 2.3, 2.6)) * (1 - seg(t, 3.95, 4.2));
  s.cBrasHaut = seg(t, 4.0, 4.3) * (1 - seg(t, 5.0, 5.25));
  s.cPointeToi = E.outBack(seg(t, 5.45, 5.8));
  s.cBulle = E.outBack(seg(t, 2.45, 2.8)) * (1 - seg(t, 3.85, 4.05));
  s.cTourne = E.inOut(seg(t, 5.0, 5.45));
  s.cFinale = E.outBack(seg(t, 5.55, 5.9));
  s.cRegardGauche = t < 2.3 ? 0 : (t < 5.0 ? 1 : 1 - seg(t, 5.0, 5.3));
  s.confettis = seg(t, 3.95, 6.0);
  s.eclats = seg(t, 1.75, 2.35);
  s.t = t;
  return s;
};
