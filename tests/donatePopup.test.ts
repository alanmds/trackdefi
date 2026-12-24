import { describe, expect, it } from "vitest";
import { COOLDOWN_DAYS, MIN_SCANS, onScanDone, parsePopupState, type PopupState } from "../app/donatePopup";
import { fundedShare } from "../app/custos";
import en from "../app/i18n/messages/en/ui";
import ptBr from "../app/i18n/messages/pt-br/ui";

const DAY = 24 * 60 * 60 * 1000;
const T0 = Date.UTC(2026, 11, 24);

function run(state: PopupState, times: number[]) {
  const shown: number[] = [];
  for (const t of times) {
    const r = onScanDone(state, t);
    state = r.state;
    if (r.show) shown.push(t);
  }
  return { state, shown };
}

describe("convite de apoio: quando aparece", () => {
  it("nunca antes da 3ª carteira lida", () => {
    const { shown } = run(parsePopupState(null), [T0, T0 + 1, T0 + 2]);
    expect(MIN_SCANS).toBe(3);
    expect(shown).toEqual([T0 + 2]);
  });

  it("no máximo uma vez a cada 30 dias", () => {
    const times = Array.from({ length: 40 }, (_, i) => T0 + i * DAY);
    const { shown } = run(parsePopupState(null), times);
    expect(shown).toEqual([T0 + 2 * DAY, T0 + (2 + COOLDOWN_DAYS) * DAY]);
  });

  it("estado corrompido ou data no futuro não travam nem disparam em loop", () => {
    expect(parsePopupState("lixo")).toEqual({ scans: 0, lastShown: null });
    expect(parsePopupState({ scans: -4, lastShown: "x" })).toEqual({ scans: 0, lastShown: null });
    const r = onScanDone({ scans: 10, lastShown: T0 + 365 * DAY }, T0);
    expect(r.show).toBe(true);
    expect(onScanDone(r.state, T0 + DAY).show).toBe(false);
  });
});

describe("barra de custo × gorjetas", () => {
  it("fração coberta fica entre 0 e 1", () => {
    expect(fundedShare(0, 2822)).toBe(0);
    expect(fundedShare(282.2, 2822)).toBeCloseTo(0.1);
    expect(fundedShare(9999, 2822)).toBe(1);
    expect(fundedShare(10, 0)).toBe(0);
  });

  it("os textos do convite não soam como golpe cripto", () => {
    const golpeEn =
      /\b(airdrop|giveaway|double|guarantee\w*|profit\w*|rewards?|earn\w*|returns?|yield\w*|connect\w*|seed|verify|private key|send|urgent|last chance|now or never)\b/i;
    const golpePt =
      /\b(airdrop|sorteio|dobr\w*|garant\w*|lucr\w*|recompensas?|ganh\w*|retorno|rendimentos?|conect\w*|seed|verifi\w*|chave privada|enviar|urgente|última chance)\b/i;
    for (const t of [en.donatePopup.title, en.donatePopup.body, en.donatePopup.note, en.costbar.raised, en.costbar.none])
      expect(t, t).not.toMatch(golpeEn);
    for (const t of [ptBr.donatePopup.title, ptBr.donatePopup.body, ptBr.donatePopup.note, ptBr.costbar.raised, ptBr.costbar.none])
      expect(t, t).not.toMatch(golpePt);
  });
});
