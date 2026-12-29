/* Idioma del video: qué subtítulos corresponden al idioma del menú y la voz del navegador cuando no hay MP3 grabado */
const VARIANTES = { yue: 'zh-TW', 'pt-PT': 'pt', 'fr-CA': 'fr', qu: 'es', ay: 'es', gn: 'es' };
/** El menú tiene más de 200 idiomas; los que no están en SUBTITLES_I18N ven el video en inglés. */
export function idiomaVideo(codigo, textos) {
  const c = VARIANTES[codigo] || codigo || 'es';
  return textos[c] ? c : textos.en && c !== 'es' ? 'en' : 'es';
}

const VOCES = { es: 'es-PE', en: 'en-US', pt: 'pt-BR', 'zh-CN': 'zh-CN', 'zh-TW': 'zh-TW', ja: 'ja-JP', ko: 'ko-KR', fr: 'fr-FR', de: 'de-DE', it: 'it-IT', ru: 'ru-RU', ar: 'ar-SA', hi: 'hi-IN' };
const LETRAS_SEG = { 'zh-CN': 4.2, 'zh-TW': 4.2, ja: 6.4, ko: 5.8, ar: 11, hi: 12 }; // cuánto se lee por segundo a velocidad normal; en los demás, 13.5
const VELOCIDAD = .95; // siempre la misma, tranquila: el video espera a la voz, no la voz al video
const FEMENINAS = /paulina|sabina|dalia|camila|m[oó]nica|elena|samantha|jenny|aria|zira|luciana|francisca|tingting|ting-ting|xiaoxiao|mei-?jia|hsiaochen|hsiaoyu|hanhan|yating|kyoko|nanami|yuna|sunhi|amelie|amélie|audrey|denise|hortense|anna|katja|hedda|alice|federica|elsa|isabella|milena|katya|irina|svetlana|lekha|swara|kalpana|hoda|laila|salma|zariyah|female|google/i;

export function crearLocutor() {
  const voz = window.speechSynthesis; let dicha = -1, turno = 0, habla = null, factor = 1;
  if (!voz) return { hablar() {}, preparar() {}, callar() {}, ritmo: () => 1, espera: () => false };
  voz.getVoices(); // Chrome las carga la primera vez que se piden
  const elegir = (lang) => {
    const base = lang.slice(0, 2), lista = voz.getVoices().filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(base) && !/^zh.HK/i.test(v.lang)); // zh-HK es cantonés, no mandarín
    const exacta = lista.filter((v) => v.lang.replace('_', '-') === lang);
    return exacta.find((v) => FEMENINAS.test(v.name)) || lista.find((v) => FEMENINAS.test(v.name)) || exacta[0] || lista[0] || null;
  };
  return {
    hablar(t, subtitulos, idioma) {
      const i = subtitulos.findLastIndex((x) => t >= x.start); if (i <= dicha) return; dicha = i;
      const { start, end, text, tts } = subtitulos[i], lang = VOCES[idioma] || idioma;
      // Se lee letra por letra y sin punto: "Corp." con punto lo leen como "Corporación"
      const dicho = (tts || text).replace(/FYP CORP/g, 'F-Y-P Corp').replace(/Corp\.(?=\s)/g, 'Corp,').replace(/^(\.{3}|…+)|(\.{3}|…+)$/g, '');
      const u = new SpeechSynthesisUtterance(dicho), yo = ++turno, base = dicho.length / (LETRAS_SEG[idioma] || 13.5) / VELOCIDAD; u.lang = lang; u.voice = elegir(lang); u.rate = VELOCIDAD;
      habla = { u, empezo: 0, pedida: performance.now(), dura: base * factor, sitio: end - t };
      u.onstart = () => { if (yo === turno) habla.empezo = performance.now(); };
      // Cada voz lee a su paso: lo que tardó esta frase ajusta el cálculo de la siguiente
      u.onend = u.onerror = (e) => { if (yo !== turno) return; if (e.type === 'end' && habla.empezo) factor = Math.min(1.8, Math.max(.6, (performance.now() - habla.empezo) / 1000 / base)); habla = null; };
      voz.speak(u);
    },
    /** A qué paso avanza el video para que la imagen acompañe a la frase (1 = normal) */
    ritmo: () => (habla ? Math.min(1, Math.max(.6, habla.sitio / (habla.dura + .3))) : 1),
    /** La frase todavía suena: la siguiente escena espera. Si el teléfono no avisa que empezó o que terminó, no se espera más */
    espera() {
      if (!habla) return false; const ya = performance.now();
      return habla.empezo ? ya - habla.empezo < (habla.dura * 1.6 + 2) * 1000 : ya - habla.pedida < 1500;
    },
    preparar(t, subtitulos, abrir) {
      turno++; habla = null; voz.cancel(); dicha = subtitulos.findLastIndex((x) => t > x.start + (x.end - x.start) * .6); // si la cortaron antes de la mitad, la frase se repite completa
      if (abrir) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; voz.speak(u); }
    },
    callar() { turno++; habla = null; voz.cancel(); }
  };
}
