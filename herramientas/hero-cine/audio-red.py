"""Sonido del video "Red de distribución": voz (Andrea, vidIQ) y música original en bucle.
Uso: python3 audio-red.py <carpeta con l0.mp3..l13.mp3>   ->  assets/cine/red-voz.mp3 y red-musica.mp3
Imprime dónde empieza y cuánto dura cada frase: copiarlo en FRASES (src/red.js)."""
import sys, os, subprocess, wave
import numpy as np
SR, TEMPO, HUECO = 44100, 1.08, .3
aqui = os.path.dirname(os.path.abspath(__file__)); sale = os.path.join(aqui, "../../assets/cine/")

def guardar(x, nombre, kbps, filtro):
    x = np.atleast_2d(x); w = wave.open("/tmp/red.wav", "wb"); w.setnchannels(len(x)); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x.T, -1, 1) * 32000).astype(np.int16).tobytes()); w.close()
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/red.wav", "-af", filtro, "-ar", str(SR), "-b:a", kbps, sale + nombre], check=True)

# Voz: todas las frases en un solo archivo, separadas por silencio
partes, tabla, t = [np.zeros(int(.1 * SR))], [], .1
for i in range(14):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{sys.argv[1]}/l{i}.mp3", "-af", f"atempo={TEMPO},highpass=f=80", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(p, np.int16) / 32768; tabla.append([round(t, 2), round(len(x) / SR, 2)]); partes += [x, np.zeros(int(HUECO * SR))]; t += len(x) / SR + HUECO
v = np.concatenate(partes); guardar(v / np.abs(v).max() * .85, "red-voz.mp3", "80k", "loudnorm=I=-16:TP=-1.5:LRA=9"); print(tabla)

# Música: 16 s circulares (lo que pasa del final vuelve al inicio), con 1 s de margen a cada lado para que el bucle no se note
D = 16; N = D * SR; T = np.arange(N) / SR; m = np.zeros((2, N))
def pone(c, s, x): np.add.at(m[c], (int(s * SR) + np.arange(len(x))) % N, x)
for k, notas in enumerate([(50, 57, 60, 64, 65), (46, 53, 58, 62, 65), (41, 53, 57, 60, 67), (48, 55, 60, 64, 67)]):
    t = np.arange(int(4.6 * SR)) / SR; e = np.clip(t / .5, 0, 1) * np.clip((4.6 - t) / .6, 0, 1)
    for j, n in enumerate(notas):
        f = 440 * 2 ** ((n - 69) / 12)
        for c, det in ((0, 1.0015), (1, .9985)): pone(c, k * 4, e * .03 * (np.sin(2*np.pi*f*det*t + j) + .35*np.sin(4*np.pi*f*det*t) + .12*np.sin(6*np.pi*f*t)))
def nota(f, d, dec): t = np.arange(int(d*SR))/SR; return np.sin(2*np.pi*f*t) * np.exp(-t*dec) * np.clip(t/.004, 0, 1)
esc = [62, 65, 69, 72, 74, 77, 81]
for i, s in enumerate(np.arange(0, D, .25)):
    x = nota(440 * 2 ** ((esc[(i*3) % 7] - 69) / 12), .6, 9) * .04; pone(i % 2, s, x); pone(1 - i % 2, s + .012, x * .5)
for s in np.arange(0, D, .5):
    t = np.arange(int(.3*SR))/SR; k = np.sin(2*np.pi*(48*t + 5*(1-np.exp(-t*30)))) * np.exp(-t*13) * .17; pone(0, s, k); pone(1, s, k)
m /= np.abs(m).max() / .7; guardar(np.concatenate([m[:, -SR:], m, m[:, :SR]], 1), "red-musica.mp3", "96k", "anull")
