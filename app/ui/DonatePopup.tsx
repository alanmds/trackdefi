"use client";

import { useEffect, useRef, useState } from "react";
import { costLine } from "../custos";
import { DONATION_ADDRESS } from "../donate";
import { onScanDone, parsePopupState } from "../donatePopup";
import { fill } from "../i18n/rich";
import { useI18n } from "../i18n/provider";

/** onde o contador fica guardado; o sufixo muda se o formato mudar */
const STORAGE_KEY = "trackdefi.donatePopup.v1";

/**
 * Convite de apoio — cartão no canto da tela, NÃO uma janela modal: não cobre
 * as posições nem trava a página. As regras de quando aparece (3ª carteira em
 * diante, no máximo uma vez a cada 30 dias) estão em `app/donatePopup.ts`.
 *
 * Montado pela página de carteira só quando as posições terminaram de
 * carregar (`ready`). Sem localStorage (navegação privada, bloqueio), nunca
 * aparece: sem memória não há como respeitar o "uma vez por mês".
 */
export default function DonatePopup({ ready }: { ready: boolean }) {
  const { locale, ui } = useI18n();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const counted = useRef(false);
  const p = ui.donatePopup;

  useEffect(() => {
    if (!ready || counted.current) return;
    counted.current = true; // uma contagem por carteira aberta, mesmo com "Refresh"
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
      const { state, show } = onScanDone(parsePopupState(raw), Date.now());
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (show) setOpen(true);
    } catch {
      /* sem armazenamento: não mostra */
    }
  }, [ready]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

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
    <aside className="donate-pop" role="dialog" aria-modal="false" aria-labelledby="donate-pop-title">
      <button type="button" className="donate-pop-x" onClick={() => setOpen(false)} aria-label={p.closeAria}>
        ×
      </button>
      <p className="donate-pop-title" id="donate-pop-title">
        {p.title}
      </p>
      <p className="donate-pop-body">{fill(p.body, { cost: costLine(locale, ui.costbar.line) })}</p>
      <p className="donate-how">
        <code className="donate-addr" translate="no">
          {DONATION_ADDRESS}
        </code>
        <button type="button" className="donate-copy" onClick={copy} aria-label={ui.donate.copyAria}>
          {copied ? ui.donate.copied : ui.donate.copy}
        </button>
      </p>
      <p className="donate-pop-note">
        {p.note}{" "}
        <button type="button" className="donate-pop-later" onClick={() => setOpen(false)}>
          {p.later}
        </button>
      </p>
    </aside>
  );
}
