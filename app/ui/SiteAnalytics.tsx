"use client";

import { useEffect } from "react";
import { OPT_OUT_KEY, optOutDecision, withoutOptOutParam } from "../analytics-optout";
import { CF_BEACON_SRC, cfBeaconConfig } from "../cf-analytics";
import { GA_MEASUREMENT_ID, GA_SCRIPT_SRC, gaEnabledOn } from "../ga-analytics";

/*
 * Contagem de visitas (Cloudflare Web Analytics e Google Analytics 4) com a
 * porta de saída do dono (ver app/analytics-optout.ts). O Vercel Analytics
 * saiu em 15/11/2026, com a ida do site para a Hostinger: ele só funciona
 * hospedado na Vercel.
 */

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

function readFlag(): string | null {
  try {
    return localStorage.getItem(OPT_OUT_KEY);
  } catch {
    return null; // armazenamento bloqueado: conta normalmente
  }
}

function writeFlag(action: "set" | "clear"): void {
  try {
    if (action === "set") localStorage.setItem(OPT_OUT_KEY, "1");
    else localStorage.removeItem(OPT_OUT_KEY);
  } catch {
    /* sem armazenamento, a marca não fica — nada a fazer */
  }
}

/** lido no build (NEXT_PUBLIC_): sem a variável, o script não existe */
const CF_CONFIG = cfBeaconConfig(process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN);

function loadCloudflare(config: string): void {
  if (document.querySelector(`script[src="${CF_BEACON_SRC}"]`)) return;
  const s = document.createElement("script");
  s.defer = true;
  s.src = CF_BEACON_SRC;
  s.dataset.cfBeacon = config;
  document.body.appendChild(s);
}

/** o trecho padrão do gtag.js, montado aqui em vez de colado no HTML */
function loadGoogleAnalytics(): void {
  if (document.querySelector(`script[src="${GA_SCRIPT_SRC}"]`)) return;
  window.dataLayer = window.dataLayer || [];
  // o gtag.js exige o objeto `arguments` na fila, não um array comum
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  function gtag(..._args: unknown[]): void {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  }
  gtag("js", new Date());
  // a URL enviada não leva o ?notrack=0 de quem acabou de voltar à contagem
  gtag("config", GA_MEASUREMENT_ID, { page_location: withoutOptOutParam(window.location.href) });
  const s = document.createElement("script");
  s.async = true;
  s.src = GA_SCRIPT_SRC;
  document.head.appendChild(s);
}

/**
 * Cloudflare Web Analytics (ver app/cf-analytics.ts) e Google Analytics 4
 * (ver app/ga-analytics.ts). Entram uma vez por aba, depois de ler a marca do
 * dono — por isso via efeito, e não no HTML do servidor, que não enxerga o
 * localStorage.
 */
export default function SiteAnalytics() {
  useEffect(() => {
    const ga = gaEnabledOn(window.location.hostname);
    if (!CF_CONFIG && !ga) return;
    const decision = optOutDecision(window.location.href, readFlag());
    if (decision.store) writeFlag(decision.store);
    if (!decision.send) return;
    if (CF_CONFIG) loadCloudflare(CF_CONFIG);
    if (ga) loadGoogleAnalytics();
  }, []);
  return null;
}
