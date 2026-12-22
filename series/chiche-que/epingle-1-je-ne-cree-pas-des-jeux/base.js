// couleurs et petites fonctions communes (reprises du modèle de la série)
window.C = { CORAIL:'#FF6B4A', NUIT:'#1E1633', CREME:'#FBF5EC', SOLEIL:'#FFC93C', LILAS:'#CFC6DD', PEAU:'#F2C4A2' };
const clamp = x => Math.max(0, Math.min(1, x));
const seg = (t, a, b) => clamp((t - a) / (b - a));
window.lerp = (a, b, k) => a + (b - a) * k;
