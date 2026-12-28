/* Idioma del video: qué subtítulos corresponden al idioma del menú y la voz del navegador cuando no hay MP3 grabado */
const VARIANTES = { 'zh-TW': 'zh-CN', yue: 'zh-CN', 'pt-PT': 'pt', 'fr-CA': 'fr', qu: 'es', ay: 'es', gn: 'es' };
/** El menú tiene más de 200 idiomas; los que no están en SUBTITLES_I18N ven el video en inglés. */
export function idiomaVideo(codigo, textos) {
  const c = VARIANTES[codigo] || codigo || 'es';
  return textos[c] ? c : textos.en && c !== 'es' ? 'en' : 'es';
}

const VOCES = { es: 'es-PE', en: 'en-US', pt: 'pt-BR', 'zh-CN': 'zh-CN', ja: 'ja-JP', ko: 'ko-KR', fr: 'fr-FR', de: 'de-DE' };
const LETRAS_SEG = { 'zh-CN': 4.6, ja: 7, ko: 6.2 }; // cuánto se lee por segundo a velocidad normal; en los demás, 14
const FEMENINAS = /paulina|sabina|dalia|camila|m[oó]nica|elena|samantha|jenny|aria|zira|luciana|francisca|tingting|ting-ting|xiaoxiao|kyoko|nanami|yuna|sunhi|amelie|amélie|audrey|denise|hortense|anna|katja|hedda|female|google/i;

export function crearLocutor() {
  const voz = window.speechSynthesis; let dicha = -1;
  if (!voz) return { hablar() {}, preparar() {}, callar() {} };
  voz.getVoices(); // Chrome las carga la primera vez que se piden
  const elegir = (lang) => {
    const base = lang.slice(0, 2), lista = voz.getVoices().filter((v) => v.lang.replace('_', '-').toLowerCase().startsWith(base));
    const exacta = lista.filter((v) => v.lang.replace('_', '-') === lang);
    return exacta.find((v) => FEMENINAS.test(v.name)) || lista.find((v) => FEMENINAS.test(v.name)) || exacta[0] || lista[0] || null;
  };
  return {
    hablar(t, subtitulos, idioma) {
      const i = subtitulos.findLastIndex((x) => t >= x.start); if (i <= dicha) return; dicha = i;
      const { start, end, text, tts } = subtitulos[i], lang = VOCES[idioma] || idioma;
      // Se lee letra por letra y sin punto: "Corp." con punto lo leen como "Corporación"
      const dicho = (tts || text).replace(/FYP CORP/g, 'F-Y-P Corp').replace(/Corp\.(?=\s)/g, 'Corp,').replace(/^(\.{3}|…+)|(\.{3}|…+)$/g, '');
      const u = new SpeechSynthesisUtterance(dicho); u.lang = lang; u.voice = elegir(lang);
      u.rate = Math.min(1.4, Math.max(1, dicho.length / (LETRAS_SEG[idioma] || 14) / (end - start))); // que termine antes de la siguiente
      voz.speak(u);
    },
    preparar(t, subtitulos, abrir) {
      voz.cancel(); dicha = subtitulos.findLastIndex((x) => t > x.start + .5);
      if (abrir) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; voz.speak(u); }
    },
    callar() { voz.cancel(); }
  };
}
