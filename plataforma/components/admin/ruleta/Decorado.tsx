// Fondo de cada tema. El mercado de Taiwán (linternas y Taipei 101) viene de la ruleta original de FYP CORP.
import type { Aspecto, TemaPropio } from "@/lib/ruleta";

const LINTERNAS = [{ x: 4, y: 44, l: "福" }, { x: 12, y: 18, l: "吉" }, { x: 49, y: 18, l: "茶" }, { x: 57, y: 44, l: "發" }];
const GUIRNALDA = Array.from({ length: 17 }, (_, i) => ({ x: (i + 0.5) * (100 / 17), y: 5 + 16 * (1 - ((i - 8) / 8.5) ** 2) }));

/** `fijo`: a pantalla completa se queda quieto mientras el contenido se desplaza */
export function Decorado({ aspecto: { tema, propio }, fijo }: { aspecto: Aspecto; fijo: boolean }) {
  const lugar = `pointer-events-none inset-0 ${fijo ? "fixed" : "absolute"}`;
  if (propio) return (
    <div aria-hidden className={`${lugar} overflow-hidden`} style={{ background: `radial-gradient(75% 50% at 50% 0%, ${propio.brillo}4d, transparent), radial-gradient(70% 45% at 85% 100%, ${propio.brillo}33, transparent)` }}><Adornos {...propio} /></div>
  );
  if (tema === "dorado") return <div aria-hidden className={lugar} style={{ background: "radial-gradient(60% 55% at 38% 45%, rgb(232 185 49 / .2), transparent)" }} />;
  return (
    <div aria-hidden className={`${lugar} overflow-hidden`}>
      {tema === "mercado" ? <>
        <div className="absolute inset-0" style={{ background: "radial-gradient(70% 45% at 50% 0%, rgb(255 42 95 / .3), transparent), radial-gradient(60% 50% at 100% 80%, rgb(255 123 0 / .16), transparent)" }} />
        <svg viewBox="0 0 1200 260" preserveAspectRatio="xMidYMax slice" className="absolute bottom-0 left-[-31rem] h-56 w-[65rem] opacity-40 lg:left-0 lg:opacity-60 lg:w-full">
          <path fill="#3a1c63" d="M0,260 L0,210 L45,210 L45,190 L85,190 L85,215 L125,215 L145,195 L130,195 L165,172 L150,172 L180,150 L165,150 L195,128 L200,108 L205,128 L235,150 L220,150 L250,172 L235,172 L270,195 L255,195 L275,215 L330,215 L330,185 L390,185 L390,220 L460,220 L460,195 L530,195 L530,225 L680,225 L680,195 L740,195 L740,215 L820,215 L885,215 L890,180 L880,180 L895,152 L883,152 L898,124 L886,124 L901,96 L889,96 L904,68 L894,68 L908,42 L913,42 L915,10 L917,42 L922,42 L936,68 L926,68 L941,96 L931,96 L944,124 L932,124 L947,152 L935,152 L950,180 L940,180 L945,215 L1010,215 L1025,190 L1015,190 L1045,168 L1035,168 L1060,148 L1065,135 L1070,148 L1095,168 L1085,168 L1115,190 L1105,190 L1120,215 L1200,215 L1200,260 Z" />
        </svg>
        {LINTERNAS.map((l) => (
          <span key={l.l} className="absolute hidden w-9 -translate-x-1/2 flex-col items-center lg:flex" style={{ left: `${l.x}%`, top: 0 }}>
            <span className="w-px bg-amber-300/50" style={{ height: l.y }} />
            <span className="h-1.5 w-4 rounded-sm bg-amber-400" />
            <span className="flex h-11 w-9 items-center justify-center rounded-[45%] text-sm font-extrabold text-amber-100" style={{ background: "radial-gradient(circle at 50% 45%, #ff8552, #e6193c 65%, #990822)", boxShadow: "0 0 26px rgb(255 72 60 / .55)" }}>{l.l}</span>
            <span className="h-3 w-1 rounded-b bg-amber-400" />
          </span>
        ))}
      </> : <>
        {tema === "navidad" && <Adornos adornos={["❄️"]} efecto="caen" />}
        <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[60px] w-full"><path d="M0 4 Q50 40 100 4" fill="none" stroke="#fff" strokeOpacity=".45" vectorEffect="non-scaling-stroke" /></svg>
        {GUIRNALDA.map((p, i) => (
          <span key={i} className="absolute -translate-x-1/2" style={{
            left: `${p.x}%`, top: p.y, background: (tema === "fiesta" ? ["#ff5d8f", "#ffd84d", "#4fe0c0"] : ["#e23a45", "#ffd56b", "#fff6dc"])[i % 3],
            ...(tema === "fiesta" ? { width: 18, height: 20, clipPath: "polygon(0 0, 100% 0, 50% 100%)" } : { width: 10, height: 13, borderRadius: "50%", boxShadow: "0 0 14px 2px rgb(255 213 107 / .5)" }),
          }} />
        ))}
      </>}
    </div>
  );
}

/** Emojis de la temática moviéndose detrás de todo. Repartidos por la proporción áurea: parejos sin verse en fila. */
function Adornos({ adornos, efecto }: Pick<TemaPropio, "adornos" | "efecto">) {
  return Array.from({ length: 16 }, (_, i) => {
    const a = (i * 0.618) % 1, b = (i * 0.383) % 1, dura = efecto === "flotan" ? 6 + b * 5 : 13 + b * 12;
    return <span key={i} className={`adorno adorno-${efecto}`} style={{ left: `${a * 96}%`, ...(efecto === "flotan" ? { top: `${b * 92}%` } : {}), fontSize: `${1.3 + ((i * 7) % 5) * 0.35}rem`, animationDuration: `${dura}s`, animationDelay: `${-a * dura}s` }}>{adornos[i % adornos.length]}</span>;
  });
}
