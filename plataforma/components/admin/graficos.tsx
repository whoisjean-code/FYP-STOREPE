"use client";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Legend, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { soles } from "@/lib/formato";

const tooltipSoles = (v: unknown) => soles(Number(v));
const ejeSoles = (v: number) => `S/${v >= 1000 ? `${(v / 1000).toFixed(1)}k` : v}`;
const COLORES = { ingreso: "#0284C7", costo: "#94A3B8", ganancia: "#16A34A", gastos: "#F97316" };

export function GraficoEscalas({ datos }: { datos: { nombre: string; ingreso: number; costo: number; ganancia: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={datos} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
        <XAxis dataKey="nombre" tick={{ fontSize: 11 }} interval={0} angle={-12} textAnchor="end" height={50} />
        <YAxis tickFormatter={ejeSoles} tick={{ fontSize: 11 }} width={56} />
        <Tooltip formatter={tooltipSoles} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="ingreso" name="Ingreso por caja" fill={COLORES.ingreso} radius={[4, 4, 0, 0]} />
        <Bar dataKey="costo" name="Costo por caja" fill={COLORES.costo} radius={[4, 4, 0, 0]} />
        <Bar dataKey="ganancia" name="Ganancia por caja" fill={COLORES.ganancia} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function GraficoRecuperacion({ datos, meta }: { datos: { fecha: string; cobrado: number }[]; meta: number }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={datos} margin={{ top: 16, right: 12, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="gRec" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#16A34A" stopOpacity={0.35} />
            <stop offset="100%" stopColor="#16A34A" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
        <XAxis dataKey="fecha" tick={{ fontSize: 11 }} />
        <YAxis tickFormatter={ejeSoles} tick={{ fontSize: 11 }} width={56} domain={[0, (max: number) => Math.max(max, meta) * 1.1]} />
        <Tooltip formatter={tooltipSoles} />
        <ReferenceLine y={meta} stroke="#E11D48" strokeDasharray="6 4" label={{ value: `Inversión ${soles(meta)}`, fontSize: 11, fill: "#E11D48", position: "insideTopLeft" }} />
        <Area type="stepAfter" dataKey="cobrado" name="Cobrado acumulado" stroke="#16A34A" strokeWidth={2} fill="url(#gRec)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function GraficoMensual({ datos }: { datos: { mes: string; ventas: number; costo: number; gastos: number; utilidad: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={datos} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
        <XAxis dataKey="mes" tick={{ fontSize: 11 }} />
        <YAxis tickFormatter={ejeSoles} tick={{ fontSize: 11 }} width={56} />
        <Tooltip formatter={tooltipSoles} />
        <Legend wrapperStyle={{ fontSize: 12 }} />
        <Bar dataKey="ventas" name="Ventas" fill={COLORES.ingreso} radius={[4, 4, 0, 0]} />
        <Bar dataKey="costo" name="Costo vendido" fill={COLORES.costo} radius={[4, 4, 0, 0]} />
        <Bar dataKey="gastos" name="Gastos" fill={COLORES.gastos} radius={[4, 4, 0, 0]} />
        <Bar dataKey="utilidad" name="Utilidad" fill={COLORES.ganancia} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function GraficoSimulacion({ datos }: { datos: { nombre: string; valor: number; color: string }[] }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={datos} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E2E8F0" />
        <XAxis type="number" tickFormatter={ejeSoles} tick={{ fontSize: 11 }} />
        <YAxis type="category" dataKey="nombre" width={130} tick={{ fontSize: 11 }} />
        <Tooltip formatter={tooltipSoles} />
        <Bar dataKey="valor" name="Monto" radius={[0, 4, 4, 0]}
          shape={(p: unknown) => {
            const q = p as { x: number; y: number; width: number; height: number; payload: { color: string } };
            return <rect x={q.x} y={q.y} width={Math.max(0, q.width)} height={q.height} rx={4} fill={q.payload.color} />;
          }} />
      </BarChart>
    </ResponsiveContainer>
  );
}
