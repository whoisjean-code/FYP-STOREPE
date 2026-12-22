"""Pista del hero: voz (Andrea, vidIQ) + música y efectos originales hechos aquí -> assets/cine/voz.mp3
Uso: python3 audio.py <carpeta con l0.mp3..l8.mp3>   (una frase por archivo)"""
import sys, os, subprocess, wave
import numpy as np
SR, DUR = 48000, 44.6
N = int(SR * DUR); T = np.arange(N) / SR
INICIOS, TEMPO = [.8, 6.4, 11, 17.5, 22.5, 28.05, 33.6, 36.6, 39.95], 1.08  # iguales a VOZ en src/cine.js
rng = np.random.default_rng(7)
carpeta = sys.argv[1]; aqui = os.path.dirname(os.path.abspath(__file__))

def pone(dst, s, x):
    i = int(s * SR); n = min(len(x), len(dst) - i)
    if n > 0: dst[i:i+n] += x[:n]
def filtro(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (f / hi) ** 4) * (1 - 1 / (1 + (f / max(lo, 1)) ** 4)); return np.fft.irfft(X, len(x))

voz = np.zeros(N)
for i, s in enumerate(INICIOS):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{carpeta}/l{i}.mp3", "-af", f"atempo={TEMPO},highpass=f=80", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(p, np.int16) / 32768; print(i, s, round(s + len(x) / SR, 2)); pone(voz, s, x)

m = np.zeros((2, N))
# Colchón cálido: Re menor 9, Si bemol, Fa, Do; un acorde por escena
for ini, fin, notas in [(0, 6.1, (50, 57, 60, 64, 65)), (6.1, 10.45, (46, 53, 58, 62, 65)), (10.45, 17.4, (41, 53, 57, 60, 67)), (17.4, 22.2, (48, 55, 60, 64, 67)),
                          (22.2, 27.7, (50, 57, 60, 64, 65)), (27.7, 33.4, (46, 53, 58, 62, 65)), (33.4, 36.4, (41, 53, 57, 60, 67)), (36.4, 39.75, (48, 55, 60, 64, 67)), (39.75, 44.6, (50, 57, 62, 66, 69))]:
    e = np.clip((T - ini) / .5, 0, 1) * np.clip((fin + .5 - T) / .6, 0, 1)
    for k, n in enumerate(notas):
        f = 440 * 2 ** ((n - 69) / 12)
        for c, det in ((0, 1.0015), (1, .9985)):
            m[c] += e * .028 * (np.sin(2*np.pi*f*det*T + k) + .35*np.sin(4*np.pi*f*det*T) + .12*np.sin(6*np.pi*f*T))
# Pulso y destellos
def nota(f, d, dec): t = np.arange(int(d*SR))/SR; return np.sin(2*np.pi*f*t) * np.exp(-t*dec) * np.clip(t/.004, 0, 1)
esc = [62, 65, 69, 72, 74, 77, 81]
for i, s in enumerate(np.arange(2, 39.75, .25)):
    x = nota(440 * 2 ** ((esc[(i*3) % 7] - 69) / 12), .6, 9) * .035
    pone(m[i % 2], s, x); pone(m[1 - i % 2], s + .012, x * .5)
for s in np.arange(2, 39.75, .5):
    t = np.arange(int(.3*SR))/SR; k = np.sin(2*np.pi*(48*t + 5*(1-np.exp(-t*30)))) * np.exp(-t*13) * .16
    pone(m[0], s, k); pone(m[1], s, k)
# Golpes graves y barridos en cada cambio
for s, g in ((.75, .5), (6.15, .4), (10.55, .35), (12.75, .35), (15.45, .35), (17.4, .3), (22.3, .35), (27.75, .45), (29, .45), (30.95, .35), (35.32, .55), (36.41, .5), (39.75, .7)):
    t = np.arange(int(1.6*SR))/SR; b = np.sin(2*np.pi*(38*t + 7*(1-np.exp(-t*18)))) * np.exp(-t*3.2) * g * .5
    pone(m[0], s, b); pone(m[1], s, b)
    d = .7; w = filtro(rng.standard_normal(int(d*SR)), 500, 5000); w *= np.linspace(0, 1, len(w))**2.5 * g * .35; w[-600:] *= np.linspace(1, 0, 600)
    pan = np.linspace(.2, .8, len(w)); pone(m[0], max(0, s-d), w*(1-pan)); pone(m[1], max(0, s-d), w*pan)
# Perlas que explotan, garantías, pasos, toque del botón y brillo final
for j in range(13):
    t = np.arange(int(.12*SR))/SR; x = np.sin(2*np.pi*(520 + j*5 % 13*45)*t*(1 + t*6)) * np.exp(-t*38) * .13; pone(m[j % 2], 14.2 + j/13*.8, x); pone(m[1-j % 2], 14.2 + j/13*.8, x*.5)
for j, s in enumerate((18.15, 19.4, 20.7, 23.8, 25.15, 26.45)):
    x = nota(880 * 2 ** ([0, 2, 5][j % 3] / 12), .5, 9) * .09; pone(m[0], s, x); pone(m[1], s + .01, x)
pone(m[0], 25.28, nota(1318, .3, 18)*.14); pone(m[1], 25.28, nota(1976, .3, 16)*.12)
for j, n in enumerate((86, 90, 93, 98, 102)):
    x = nota(440 * 2 ** ((n - 69) / 12), 1.6, 3.2) * .05; pone(m[j % 2], 41.9 + j*.06, x); pone(m[1-j % 2], 41.92 + j*.06, x*.6)
# La música baja cuando habla la voz
env = np.abs(voz); k = int(.12*SR); env = np.convolve(env, np.ones(k)/k, "same"); duck = 1 - .5*np.clip(env/.05, 0, 1)
v = voz / np.abs(voz).max() * .82
mx = np.stack([m[0]*duck*.75 + v, m[1]*duck*.75 + v]); mx *= np.clip((DUR - T)/.6, 0, 1); mx = np.tanh(mx*1.05)
w = wave.open("/tmp/mezcla.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mx.T*32000).astype(np.int16).tobytes()); w.close()
sal = os.path.join(aqui, "../../assets/cine/voz.mp3"); os.makedirs(os.path.dirname(sal), exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/mezcla.wav", "-af", "loudnorm=I=-15:TP=-1.5:LRA=9", "-ar", "48000", "-b:a", "112k", sal], check=True)
