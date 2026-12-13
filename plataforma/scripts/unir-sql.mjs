// Une las migraciones y el seed en un solo archivo para pegarlo en el SQL Editor de Supabase.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = join(dirname(fileURLToPath(import.meta.url)), "..", "supabase");
const partes = readdirSync(join(dir, "migrations")).filter((f) => f.endsWith(".sql")).sort()
  .map((f) => `-- >>> migrations/${f}\n${readFileSync(join(dir, "migrations", f), "utf8")}`);
partes.push(`-- >>> seed.sql\n${readFileSync(join(dir, "seed.sql"), "utf8")}`);
writeFileSync(join(dir, "instalar_todo.sql"),
  `-- ARCHIVO GENERADO con "npm run sql:unir". Pégalo completo en Supabase → SQL Editor → Run.\n-- Solo para un proyecto NUEVO (vacío).\n\n${partes.join("\n\n")}`);
console.log("supabase/instalar_todo.sql listo");
