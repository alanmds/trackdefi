import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

/* Roda o script de verdade numa pasta descartável: ele calcula tudo a partir de
   onde está, então uma cópia nunca toca nos dados reais de privado/. */
let raiz: string;
const T0 = Date.UTC(2026, 11, 24, 12) / 1000;
const pasta = () => path.join(raiz, "privado", "horas");

function gravar(arquivo: string, computador: string, minutos: number[]) {
  writeFileSync(path.join(pasta(), arquivo), JSON.stringify({ computador, eventos: minutos.map((m) => T0 + m * 60), interacoes: [] }));
}

function rodar(args: string[], nuvem = false): string {
  const env: NodeJS.ProcessEnv = { ...process.env, HOME: raiz, USERPROFILE: raiz, CLAUDE_CODE_SESSION_ID: "abcd1234-xyz" };
  env.CLAUDE_CODE_REMOTE = nuvem ? "true" : "";
  return execFileSync(process.execPath, [path.join(raiz, "scripts", "horas.mjs"), ...args], { env, encoding: "utf8" });
}

beforeEach(() => {
  raiz = realpathSync(mkdtempSync(path.join(tmpdir(), "horas-")));
  for (const d of ["scripts", "app", "privado/horas"]) mkdirSync(path.join(raiz, d), { recursive: true });
  cpSync(path.resolve("scripts/horas.mjs"), path.join(raiz, "scripts", "horas.mjs"));
  writeFileSync(
    path.join(raiz, "privado", "custos.json"),
    JSON.stringify({ brlPorUsd: 5, cotacaoData: "x", assinaturaInicio: "2026-12", linhas: [{ tipo: "t", unidade: "h", valor: 10, quantidade: "horas", destino: "d" }] }),
  );
});
afterEach(() => rmSync(raiz, { recursive: true, force: true }));

describe("npm run horas com sessões na nuvem", () => {
  it("soma a nuvem sem contar em dobro o que coincide ou foi exportado duas vezes", () => {
    gravar("computador-1.json", "Computador 1", [0, 30, 60]); // 1 h
    gravar("nuvem-a-1.json", "Nuvem a", [30, 60, 90]); // meia hora coincide
    gravar("nuvem-a-2.json", "Nuvem a", [30, 60, 90, 120]); // exportação mais nova
    const out = rodar(["--so-ler"]);
    expect(out).toContain("união de 2 fontes");
    expect(out).toMatch(/TOTAL \(união.*: 2\.0 h/);
    expect(JSON.parse(readFileSync(path.join(raiz, "app", "custos-total.json"), "utf8"))).toMatchObject({ horas: 2, totalUsd: 4 });
  });

  it("na nuvem exporta só horários e não mexe no custo do site", () => {
    const proj = path.join(raiz, ".claude", "projects", raiz.replace(/[^A-Za-z0-9]/g, "-"));
    mkdirSync(proj, { recursive: true });
    const linha = (min: number, kind: string, texto: string) =>
      JSON.stringify({ type: "user", timestamp: new Date((T0 + min * 60) * 1000).toISOString(), origin: { kind }, message: { content: texto } });
    writeFileSync(path.join(proj, "s.jsonl"), [linha(0, "human", "SEGREDO"), linha(30, "task-notification", "aviso")].join("\n"));
    rodar([], true);
    const [arq] = readdirSync(pasta());
    expect(arq).toMatch(/^nuvem-abcd1234-\d{8}T\d{4}\.json$/);
    const txt = readFileSync(path.join(pasta(), arq), "utf8");
    expect(txt).not.toContain("SEGREDO");
    expect(JSON.parse(txt)).toMatchObject({ computador: "Nuvem abcd1234", eventos: [T0, T0 + 1800], interacoes: [T0] });
    expect(existsSync(path.join(raiz, "app", "custos-total.json"))).toBe(false);
  });
});
