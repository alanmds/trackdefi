import total from "./custos-total.json";
import raised from "./doacoes.json";
import type { Locale } from "./i18n/config";
import { localeInfo } from "./i18n/config";
import { pl, type Plural } from "./i18n/rich";

/**
 * Totais de custo e tempo do projeto, mostrados na faixa do topo de toda página.
 *
 * Os números vêm de `app/custos-total.json`, gerado por `npm run horas` a partir
 * da tabela privada (privado/custos.json). Não editar o JSON à mão: rodar o
 * script e commitar o arquivo. Valores já saem em dólares.
 */
export const COST_TOTALS: { horas: number; totalUsd: number; atualizadoEm: string } = total;

/** A frase (singular/plural) em inglês — o padrão das funções abaixo. */
const EN_LINE: Plural = {
  one: "So far this site has taken about {n} hour of work and US$ {usd} to build and run.",
  other: "So far this site has taken about {n} hours of work and US$ {usd} to build and run.",
};

/**
 * "So far this site has taken about 30 hours of work and US$ 445 to build and
 * run." — horas inteiras, dólar com o separador de milhar do idioma. A frase
 * do idioma vem do dicionário (`ui.costbar.line`).
 */
export function costLine(
  locale: Locale = "en",
  line: Plural = EN_LINE,
  t: { horas: number; totalUsd: number } = COST_TOTALS,
): string {
  const hours = Math.round(t.horas);
  return pl(locale, line, hours, { usd: t.totalUsd.toLocaleString(localeInfo(locale).intl) });
}


/**
 * Quanto já entrou de gorjeta, em dólares — RESERVA. Desde 24/12/2026 o número
 * da tela vem de `/api/donations`, que lê a blockchain sozinho
 * (core/donations.ts). Este, de `app/doacoes.json`, é o valor de partida antes
 * da resposta chegar e o que vale se a leitura falhar; não precisa mais ser
 * atualizado a cada gorjeta.
 */
export const RAISED: { arrecadadoUsd: number; atualizadoEm: string } = raised;

/**
 * Fração do custo já coberta, de 0 a 1. A meta é o total do modelo de custos
 * (`npm run horas`): trabalho + assinaturas desde o começo.
 */
export function fundedShare(raisedUsd: number = RAISED.arrecadadoUsd, goalUsd: number = COST_TOTALS.totalUsd): number {
  if (!(goalUsd > 0) || !(raisedUsd > 0)) return 0;
  return Math.min(1, raisedUsd / goalUsd);
}

/** valor arrecadado: com centavos abaixo de US$ 100 (gorjeta pequena não vira "0") */
export function usdRaised(locale: Locale, usd: number): string {
  if (usd >= 100) return usdWhole(locale, usd);
  return usd.toLocaleString(localeInfo(locale).intl, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** "US$ 1,234" com o separador de milhar do idioma */
export function usdWhole(locale: Locale, usd: number): string {
  return Math.round(usd).toLocaleString(localeInfo(locale).intl);
}
