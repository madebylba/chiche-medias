# La voix (le son des vidéos lip-sync pendant les face cam) et des bruitages discrets faits en code, seulement ceux que la fiche prévoit.
# python3 scripts/son.py <fc1.wav> <milieu1.wav> <milieu2.wav> <fc2.wav> <sortie.wav>   (wav mono 44,1 kHz)
import sys, wave, numpy as np
SR = 44100; DUREE = 107.5
def lit(f): w = wave.open(f); return np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
fc1, m1, m2, fc2 = [lit(f) for f in sys.argv[1:5]]
piste = np.zeros(int(DUREE * SR), np.float32); sfx = np.zeros_like(piste); rng = np.random.default_rng(7)
def pose(dest, t, x, g=1.0):
    i = int(t * SR); j = min(len(dest), i + len(x)); dest[i:j] += x[:j - i] * g
for t, x in ((0.0, fc1), (4.15, m1), (49.65, m2), (95.25, fc2)):
    x = x.copy(); n = int(0.008 * SR); x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n); pose(piste, t, x)
def env(n, att, dec): t = np.arange(n) / SR; return np.minimum(1, t / att) * np.exp(-t / dec)
def plop(f0=620, f1=230, d=0.11):
    n = int(d * SR); t = np.arange(n) / SR; f = f1 + (f0 - f1) * np.exp(-t / 0.022); return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.002, d / 3.5)
def tinte(f, d=1.1, dec=0.33):
    n = int(d * SR); t = np.arange(n) / SR; return (np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t) + 0.16 * np.sin(2 * np.pi * 3.01 * f * t)) * env(n, 0.003, dec) / 1.56
def clic():
    n = int(0.03 * SR); b = rng.standard_normal(n); b = b - np.convolve(b, np.ones(12) / 12, 'same'); t = np.arange(n) / SR
    return (0.35 * b / np.abs(b).max() + 0.8 * np.sin(2 * np.pi * 1650 * t)) * np.exp(-t / 0.005)
# scène 2 : un petit plop à chaque appli qui tombe
for i in range(10): pose(sfx, 4.75 + i * 0.31 + 0.19, plop(620 + 25 * i, 230 + 12 * i), 0.15)
# scène 4 : tadam discret à l'arrivée de chiche
for dt, notes in ((0.0, (392.0, 523.25)), (0.17, (523.25, 659.25, 783.99))):
    for f in notes: pose(sfx, 40.55 + dt, tinte(f, 1.3, 0.16 if dt == 0 else 0.42), 0.055)
# scène 5 : trois tintements doux
for t, f in ((45.42, 1046.5), (46.66, 1174.66), (48.16, 1396.91)): pose(sfx, t, tinte(f), 0.085)
# scène 6 : petit bip de scan
n = int(0.11 * SR); t_ = np.arange(n) / SR; pose(sfx, 59.62, np.sin(2 * np.pi * 1760 * t_) * np.minimum(1, np.minimum(t_ / 0.004, (0.11 - t_) / 0.02)), 0.08)
# scène 7 : le pouce tape, puis les cliquetis de la roue, qui ralentissent un peu
pose(sfx, 65.55, plop(900, 420, 0.07), 0.12)
t, pas = 65.75, 0.062
while t < 69.1: pose(sfx, t, clic(), 0.10 * min(1, (69.4 - t) / 0.8)); t += pas; pas *= 1.022
# scène 8 : le sapin s'illumine, un petit accord doux (les rires demandés ne se font pas proprement en code)
for i, f in enumerate((783.99, 987.77, 1174.66)): pose(sfx, 77.4 + i * 0.09, tinte(f, 1.2, 0.4), 0.05)
mix = piste + sfx; mix /= max(1.0, np.abs(mix).max() / 0.97)
o = wave.open(sys.argv[5], 'wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(SR); o.writeframes((mix * 32767).astype(np.int16).tobytes()); o.close()
print('ok', len(mix) / SR)
