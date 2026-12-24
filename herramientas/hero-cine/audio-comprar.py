"""Voz del video "Cómo comprar": un diálogo entre un cliente (Francisco) y FYP CORP (Andrea), voces de vidIQ.
Uso: python3 audio-comprar.py <dialogo.mp3>   ->  assets/cine/comprar-voz.mp3
Imprime dónde empieza y cuánto dura cada frase: copiarlo en FRASES (src/comprar.js). La música es red-musica.mp3."""
import sys, os, subprocess, wave
import numpy as np
SR, TEMPO, HUECO = 44100, 1.05, .3
sale = os.path.join(os.path.dirname(os.path.abspath(__file__)), "../../assets/cine/comprar-voz.mp3")
# Inicio y duración de cada turno en el audio original (los entrega vidIQ)
TURNOS = [(0, 2.68), (2.68, 3.16), (5.84, 1.12), (6.96, 1.6), (8.56, .72), (9.28, 4.24), (13.52, 1.84), (15.36, 3.44), (18.8, 1.28), (20.08, 2.4), (22.48, 1.04), (23.52, 2.88),
          (26.4, .8), (27.2, 1.68), (28.88, .88), (29.76, 3.6), (33.36, 1.36), (34.72, 2.64), (37.36, 1.28), (38.64, 2.48), (41.12, .8), (41.92, 2.48), (44.4, 1.36), (45.76, 3.2)]
partes, tabla, t = [np.zeros(int(.1 * SR))], [], .1
for a, d in TURNOS:
    p = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(a), "-t", str(d), "-i", sys.argv[1], "-af", f"atempo={TEMPO},highpass=f=80", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(p, np.int16) / 32768
    # Quita el silencio de los bordes y deja las dos voces al mismo volumen
    e = np.sqrt(np.convolve(x ** 2, np.ones(882) / 882, "same")); i = np.flatnonzero(e > e.max() * .03); x = x[max(0, i[0] - 1300):i[-1] + 2600].copy()
    x *= .1 / np.sqrt(np.mean(x[np.abs(x) > .01] ** 2)); n = 440; x[:n] *= np.linspace(0, 1, n); x[-n:] *= np.linspace(1, 0, n)
    tabla.append([round(t, 2), round(len(x) / SR, 2)]); partes += [x, np.zeros(int(HUECO * SR))]; t += len(x) / SR + HUECO
v = np.concatenate(partes); w = wave.open("/tmp/comprar.wav", "wb"); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(v / np.abs(v).max() * .9, -1, 1) * 32000).astype(np.int16).tobytes()); w.close()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/comprar.wav", "-af", "loudnorm=I=-16:TP=-1.5:LRA=9", "-ar", str(SR), "-b:a", "80k", sale], check=True); print(tabla)
