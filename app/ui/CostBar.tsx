"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { COST_TOTALS, costLine, fundedShare, RAISED, usdRaised, usdWhole } from "../custos";
import { DONATION_ADDRESS } from "../donate";
import { fill } from "../i18n/rich";
import { useI18n } from "../i18n/provider";

/** /w/<endereço>, com ou sem prefixo de idioma (/pt-br/w/<endereço>) */
const WALLET_PAGE = /^(\/[a-z]{2}(-[a-z]{2})?)?\/w\//i;

/**
 * Faixa de apoio no topo da página de carteira — e só nela: é ali que o
 * visitante acabou de ver as próprias posições, o momento de maior gratidão.
 *
 * Desde 24/12/2026 mostra NÚMEROS em vez de uma frase genérica: o custo real
 * do projeto (modelo de `npm run horas`, em `app/custos-total.json`) e quanto
 * dele as gorjetas já cobriram, com uma barra de progresso. O arrecadado vem de
 * `/api/donations`, que lê o endereço de gorjetas na blockchain sozinho; o
 * `app/doacoes.json` é só o valor de partida e a reserva se a leitura falhar.
 */
export default function CostBar() {
  const { locale, ui } = useI18n();
  const pathname = usePathname();
  const [copied, setCopied] = useState(false);
  // começa no número do repositório e troca pela leitura da blockchain (/api/donations)
  const [raisedUsd, setRaisedUsd] = useState(RAISED.arrecadadoUsd);
  const onWallet = WALLET_PAGE.test(pathname ?? "");

  useEffect(() => {
    if (!onWallet) return;
    const ctrl = new AbortController();
    fetch("/api/donations", { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { raisedUsd?: unknown } | null) => {
        if (d && typeof d.raisedUsd === "number" && Number.isFinite(d.raisedUsd) && d.raisedUsd >= 0) {
          setRaisedUsd(d.raisedUsd);
        }
      })
      .catch(() => {
        /* sem resposta: fica o número do repositório */
      });
    return () => ctrl.abort();
  }, [onWallet]);

  if (!onWallet) return null;
  const c = ui.costbar;
  const share = fundedShare(raisedUsd);
  const pct = Math.round(share * 100);
  // "Nenhuma gorjeta ainda" só quando é zero mesmo; gorjeta pequena aparece com centavos
  const raisedText =
    raisedUsd >= 0.01
      ? fill(c.raised, {
          raised: usdRaised(locale, raisedUsd),
          goal: usdWhole(locale, COST_TOTALS.totalUsd),
        })
      : c.none;

  async function copy() {
    try {
      await navigator.clipboard.writeText(DONATION_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard indisponível — o endereço é selecionável com um clique */
    }
  }

  return (
    <aside className="costbar" aria-label={c.aria}>
      <div className="container">
        <span className="costbar-phrase">{costLine(locale, c.line)}</span>
        <span className="costbar-row">
          <span
            className="costbar-meter"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={pct}
            aria-label={fill(c.meterAria, { pct })}
          >
            {/* um fio mínimo mesmo em 0%, para a barra se ler como barra */}
            <span className="costbar-fill" style={{ width: `${Math.max(pct, 1)}%` }} />
          </span>
          <span className="costbar-raised">{raisedText}</span>
        </span>
        <span className="costbar-row">
          <span>{c.tips}</span>
          <code className="donate-addr" translate="no">
            <span className="costbar-full">{DONATION_ADDRESS}</span>
            <span className="costbar-short">
              {DONATION_ADDRESS.slice(0, 8)}…{DONATION_ADDRESS.slice(-6)}
            </span>
          </code>
          <button type="button" className="donate-copy" onClick={copy} aria-label={c.copyAria}>
            {copied ? c.copied : c.copy}
          </button>
        </span>
      </div>
    </aside>
  );
}
