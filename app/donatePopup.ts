/**
 * Regras do convite de apoio (app/ui/DonatePopup.tsx) — lógica pura, testada
 * em tests/donatePopup.test.ts.
 *
 * O convite existe para o usuário FIEL, que é quem doaria; incomodar quem
 * chegou agora só afasta. Por isso (decisão do Alan, 24/12/2026):
 * 1. Nunca na primeira visita: só a partir da MIN_SCANS-ésima carteira lida
 *    com sucesso neste navegador.
 * 2. No máximo uma vez a cada COOLDOWN_DAYS dias.
 * 3. Só depois que as posições carregaram, e sem cobrir o resultado (cartão
 *    no canto, não janela modal). Fecha com um clique.
 *
 * O estado mora no localStorage de quem visita: só um contador e uma data.
 * Não identifica ninguém e nunca sai do navegador.
 */

export const MIN_SCANS = 3;
export const COOLDOWN_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface PopupState {
  /** carteiras lidas com sucesso neste navegador (conta até o teto) */
  scans: number;
  /** quando o convite apareceu pela última vez (ms desde 1970), ou null */
  lastShown: number | null;
}

const FRESH: PopupState = { scans: 0, lastShown: null };
/** o contador não precisa crescer para sempre — só passar do mínimo */
const SCAN_CAP = 1000;

/** lê o que veio do localStorage; qualquer coisa estranha vira estado novo */
export function parsePopupState(raw: unknown): PopupState {
  if (!raw || typeof raw !== "object") return { ...FRESH };
  const r = raw as Record<string, unknown>;
  const scans = typeof r.scans === "number" && Number.isInteger(r.scans) && r.scans >= 0 ? Math.min(r.scans, SCAN_CAP) : 0;
  const lastShown = typeof r.lastShown === "number" && Number.isFinite(r.lastShown) && r.lastShown > 0 ? r.lastShown : null;
  return { scans, lastShown };
}

/**
 * Uma carteira acabou de carregar. Devolve o estado novo e se o convite deve
 * aparecer AGORA (se sim, o estado novo já registra que apareceu).
 */
export function onScanDone(prev: PopupState, now: number): { state: PopupState; show: boolean } {
  const scans = Math.min(prev.scans + 1, SCAN_CAP);
  // data no futuro (relógio do aparelho mudou): trata como nunca mostrado
  const last = prev.lastShown !== null && prev.lastShown <= now ? prev.lastShown : null;
  const rested = last === null || now - last >= COOLDOWN_DAYS * DAY_MS;
  const show = scans >= MIN_SCANS && rested;
  return { state: { scans, lastShown: show ? now : last }, show };
}
