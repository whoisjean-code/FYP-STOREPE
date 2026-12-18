"use client";
import { Fragment } from "react";

/** Muestra texto de la IA con viñetas y **negritas** simples, sin HTML. */
export function TextoIA({ texto }: { texto: string }) {
  const lineas = texto.split("\n");
  const bloques: React.ReactNode[] = [];
  let lista: string[] = [];
  const cerrarLista = () => {
    if (!lista.length) return;
    bloques.push(<ul key={`l${bloques.length}`} className="my-1 list-disc space-y-1 pl-5 marker:text-amber-500">{lista.map((l, i) => <li key={i}>{enLinea(l)}</li>)}</ul>);
    lista = [];
  };
  lineas.forEach((l) => {
    const m = /^\s*(?:[-*•]|\d+[.)])\s+(.*)$/.exec(l);
    if (m) return void lista.push(m[1]);
    cerrarLista();
    if (l.trim()) bloques.push(<p key={`p${bloques.length}`} className="my-1">{enLinea(l.replace(/^#+\s*/, ""))}</p>);
  });
  cerrarLista();
  return <div className="text-sm leading-relaxed">{bloques}</div>;
}

function enLinea(t: string) {
  return t.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g).map((p, i) =>
    /^\*\*.+\*\*$/.test(p) ? <b key={i}>{p.slice(2, -2)}</b> : /^\*.+\*$/.test(p) ? <b key={i}>{p.slice(1, -1)}</b> : <Fragment key={i}>{p}</Fragment>);
}
