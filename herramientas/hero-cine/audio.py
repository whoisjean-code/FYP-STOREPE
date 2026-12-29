"""Pista del hero: voz grabada + música y efectos originales hechos aquí -> assets/cine/voz-<idioma>.mp3
Uso: python3 audio.py <carpeta con l0.mp3..l12.mp3> es   (una frase por archivo, en el orden de SUBTITLES_I18N)
     python3 audio.py musica                             (solo música -> assets/cine/musica.mp3, para los idiomas que lee el navegador)"""
import sys, os, re, subprocess, wave
import numpy as np
SR, DUR = 48000, 70.6
# Con la voz del navegador el video avanza al ritmo de quien lee: esa música es larga, sin golpes de escena, y su cierre va D segundos después (CIERRE_MUSICA en cine.js)
D = 66 if sys.argv[1] == "musica" else 0; DUR += D
N = int(SR * DUR); T = np.arange(N) / SR
# Los mismos CORTES de src/tiempos.js: cada frase empieza con su subtítulo. TEMPO la acelera un poco para que entre antes de la siguiente
CORTES, TEMPO = [2, 8.5, 14, 19.5, 24, 28.5, 35, 40, 46, 50.5, 54.5, 60.5, 64.5, 70], 1.1
INICIOS = [s + .05 for s in CORTES[:-1]]
# V: el segundo de cada palabra, el mismo de src/tiempos.js. Cada fila que se abre tiene un toque discreto
V = {k: float(v) for k, v in re.findall(r"(\w+): ([\d.]+)", re.search(r"export const V = \{(.*?)\};", open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "src/tiempos.js")).read(), re.S)[1])}
CHOQUES = [V[k] for k in "distribuidora sede mision importar distribuir calidad directo conMarcas permiso todo exploramos tendencias ferias feria1 feria2 feria3 marcaHoy anio venta factura abastecemos bodegas minimarkets cafeterias precios material desdeHuancayo despachamos universidades enFerias eventos vision lideres solidez cobertura integridad valorCalidad compromiso cercania cotiza".split()]
rng = np.random.default_rng(7)
carpeta = sys.argv[1]; solo = carpeta == "musica"; aqui = os.path.dirname(os.path.abspath(__file__))

def pone(dst, s, x):
    i = int(s * SR); n = min(len(x), len(dst) - i)
    if n > 0: dst[i:i+n] += x[:n]
def filtro(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    X *= 1 / (1 + (f / hi) ** 4) * (1 - 1 / (1 + (f / max(lo, 1)) ** 4)); return np.fft.irfft(X, len(x))

voz = np.zeros(N)
for i, s in enumerate([] if solo else INICIOS):
    p = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{carpeta}/l{i}.mp3", "-af", f"silenceremove=start_periods=1:start_threshold=-45dB,atempo={TEMPO},highpass=f=80", "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True, check=True).stdout
    x = np.frombuffer(p, np.int16) / 32768; print(i, s, round(s + len(x) / SR, 2)); pone(voz, s, x)

m = np.zeros((2, N))
# Colchón cálido: Re menor 9, Si bemol, Fa, Do; un acorde por escena
RE, SIB, FA, DO, CIERRE = (50, 57, 60, 64, 65), (46, 53, 58, 62, 65), (41, 53, 57, 60, 67), (48, 55, 60, 64, 67), (50, 57, 62, 66, 69)
ACORDES = zip([0] + CORTES[1:-1], CORTES[1:], (RE, SIB, FA, DO, DO, RE, SIB, FA, DO, RE, SIB, FA, CIERRE))
if solo: ACORDES = [(0 if not i else i * 6 + 2.5, i * 6 + 8.5, (RE, SIB, FA, DO)[i % 4]) for i in range(21)] + [(128.5, 130.5, DO), (130.5, 136, CIERRE)]
for ini, fin, notas in ACORDES:
    e = np.clip((T - ini) / .5, 0, 1) * np.clip((fin + .5 - T) / .6, 0, 1)
    for k, n in enumerate(notas):
        f = 440 * 2 ** ((n - 69) / 12)
        for c, det in ((0, 1.0015), (1, .9985)):
            m[c] += e * .028 * (np.sin(2*np.pi*f*det*T + k) + .35*np.sin(4*np.pi*f*det*T) + .12*np.sin(6*np.pi*f*T))
# Pulso y destellos
def nota(f, d, dec): t = np.arange(int(d*SR))/SR; return np.sin(2*np.pi*f*t) * np.exp(-t*dec) * np.clip(t/.004, 0, 1)
esc = [62, 65, 69, 72, 74, 77, 81]
for i, s in enumerate(np.arange(2, 64.5 + D, .25)):
    x = nota(440 * 2 ** ((esc[(i*3) % 7] - 69) / 12), .6, 9) * .035
    pone(m[i % 2], s, x); pone(m[1 - i % 2], s + .012, x * .5)
for s in np.arange(2, 64.5 + D, .5):
    t = np.arange(int(.3*SR))/SR; k = np.sin(2*np.pi*(48*t + 5*(1-np.exp(-t*30)))) * np.exp(-t*13) * .16
    pone(m[0], s, k); pone(m[1], s, k)
# Golpes graves y barridos en cada cambio de escena
for s, g in [(.7, .5), (64.6 + D, .7)] + ([] if solo else [(V['cajas'], .5)] + [(c, .35) for c in CORTES[1:-2]]):
    t = np.arange(int(1.6*SR))/SR; b = np.sin(2*np.pi*(38*t + 7*(1-np.exp(-t*18)))) * np.exp(-t*3.2) * g * .5
    pone(m[0], s, b); pone(m[1], s, b)
    d = .7; w = filtro(rng.standard_normal(int(d*SR)), 500, 5000); w *= np.linspace(0, 1, len(w))**2.5 * g * .35; w[-600:] *= np.linspace(1, 0, 600)
    pan = np.linspace(.2, .8, len(w)); pone(m[0], max(0, s-d), w*(1-pan)); pone(m[1], max(0, s-d), w*pan)
# Toque de cada fila: corto y suave, casi sin cuerpo grave
for j, s in enumerate([] if solo else CHOQUES):
    t = np.arange(int(.35*SR))/SR; x = (np.sin(2*np.pi*(120*t + 2*(1-np.exp(-t*40)))) * np.exp(-t*26) * .05 + np.sin(2*np.pi*1760*t) * np.exp(-t*34) * .022 + np.sin(2*np.pi*2637*t) * np.exp(-t*42) * .012) * np.clip(t/.002, 0, 1)
    q = .5 + .22 * (-1) ** j; pone(m[0], s, x*(1-q)*1.6); pone(m[1], s, x*q*1.6)
# La cifra 2027 y el 100% suenan como un contador; la cinta de la caja, como un barrido corto
for ini, d in () if solo else ((V["anio"], .9), (V["todo"], 1.05)):
    for k in range(14):
        t = np.arange(int(.03*SR))/SR; pone(m[k % 2], ini + d * (1 - (1 - k/14)**.5), np.sin(2*np.pi*2100*t) * np.exp(-t*160) * .07)
w = filtro(rng.standard_normal(int(.38*SR)), 1500, 7000) * np.sin(np.linspace(0, np.pi, int(.38*SR)))**2 * .16
if not solo: pone(m[0], V["selladas"], w); pone(m[1], V["selladas"], w)
# Perlas que explotan, garantías, valores y brillo final
for j in range(0 if solo else 13):
    t = np.arange(int(.12*SR))/SR; x = np.sin(2*np.pi*(520 + j*5 % 13*45)*t*(1 + t*6)) * np.exp(-t*38) * .13; pone(m[j % 2], V['jugo'] + .15 + (j*5 % 13)/13*.86, x); pone(m[1-j % 2], V['jugo'] + .15 + (j*5 % 13)/13*.86, x*.5)
for j, s in enumerate([V[k] + D for k in (('whatsapp',) if solo else ('sanitario', 'boleta', 'original', 'integridad', 'valorCalidad', 'compromiso', 'cercania', 'whatsapp'))]):
    x = nota(880 * 2 ** ([0, 2, 5][j % 3] / 12), .5, 9) * .09; pone(m[0], s, x); pone(m[1], s + .01, x)
for j, n in enumerate((86, 90, 93, 98, 102)):
    x = nota(440 * 2 ** ((n - 69) / 12), 1.6, 3.2) * .05; pone(m[j % 2], 67.3 + D + j*.06, x); pone(m[1-j % 2], 67.32 + D + j*.06, x*.6)
# La música baja cuando habla la voz
env = np.abs(voz); k = int(.12*SR); env = np.convolve(env, np.ones(k)/k, "same"); duck = 1 - .5*np.clip(env/.05, 0, 1)
v = voz / max(np.abs(voz).max(), 1e-6) * .82
mx = np.stack([m[0]*duck*.75 + v, m[1]*duck*.75 + v]); mx *= np.clip((DUR - T)/.6, 0, 1); mx = np.tanh(mx*1.05)
w = wave.open("/tmp/mezcla.wav", "wb"); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mx.T*32000).astype(np.int16).tobytes()); w.close()
sal = os.path.join(aqui, "../../assets/cine/", "musica.mp3" if solo else f"voz-{sys.argv[2]}.mp3"); os.makedirs(os.path.dirname(sal), exist_ok=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "/tmp/mezcla.wav", "-af", "loudnorm=I=-25:TP=-6:LRA=9" if solo else "loudnorm=I=-15:TP=-1.5:LRA=9", "-ar", "48000", "-b:a", "48k" if solo else "112k", sal], check=True)
