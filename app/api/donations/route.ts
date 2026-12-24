/**
 * GET /api/donations — quanto as gorjetas já cobriram (core/donations.ts).
 *
 * A MESMA resposta para todo mundo, então cache longo: 6 h por instância (o
 * site roda num processo só na Hostinger) e na CDN. A leitura custa uma
 * chamada da Alchemy por rede — sem cache, cada visita à página de carteira
 * gastaria isso.
 *
 * Se a leitura falha, vale a última boa; sem nenhuma boa (servidor recém-
 * ligado com a rede fora, ou computador sem chaves), vale o número escrito à
 * mão em `app/doacoes.json` — `source: "manual"` diz qual foi.
 *
 * Resposta: 200 { raisedUsd, updatedAt, source, chains? } · 429 rate_limited
 */

import type { Address } from "viem";
import { alchemyUrl } from "../../../core/adapters/classic-v2/scan";
import { CHAINS } from "../../../core/chains";
import { readDonations } from "../../../core/donations";
import { FixedWindowLimiter } from "../../../core/guards";
import { RAISED } from "../../custos";
import { DONATION_ADDRESS } from "../../donate";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const TTL_MS = 6 * 60 * 60_000;
/** depois de uma falha, espera isto antes de tentar de novo (não martelar a Alchemy) */
const RETRY_MS = 15 * 60_000;
const limiter = new FixedWindowLimiter(60_000, 30);

export interface DonationsDTO {
  raisedUsd: number;
  updatedAt: string;
  source: "onchain" | "manual";
  chains?: number;
}

let good: { at: number; dto: DonationsDTO } | null = null;
let inflight: Promise<DonationsDTO> | null = null;
let failedAt = 0;

function manual(): DonationsDTO {
  return { raisedUsd: RAISED.arrecadadoUsd, updatedAt: RAISED.atualizadoEm, source: "manual" };
}

async function refresh(): Promise<DonationsDTO> {
  const endpoints = Object.entries(CHAINS)
    .filter(([, c]) => c.vm === "evm")
    .map(([id]) => ({ chainId: Number(id), url: alchemyUrl(Number(id)) }))
    .filter((e): e is { chainId: number; url: string } => e.url !== null);
  try {
    const r = await readDonations(DONATION_ADDRESS as Address, endpoints);
    if (!r) return good?.dto ?? manual();
    // leitura parcial (alguma rede falhou) MENOR que a última boa: dinheiro não some — fica a boa
    if (r.failedChains > 0 && good && r.raisedUsd < good.dto.raisedUsd) {
      failedAt = Date.now();
      return good.dto;
    }
    const dto: DonationsDTO = {
      raisedUsd: Math.round(r.raisedUsd * 100) / 100,
      updatedAt: new Date().toISOString(),
      source: "onchain",
      chains: r.chains,
    };
    good = { at: Date.now(), dto };
    return dto;
  } catch (e) {
    failedAt = Date.now();
    console.error("[api/donations] leitura falhou:", (e as Error).message);
    return good?.dto ?? manual();
  }
}

export async function GET(request: Request): Promise<Response> {
  const ip = (request.headers.get("x-forwarded-for") ?? "local").split(",")[0].trim();
  if (!limiter.check(ip)) {
    return new Response(JSON.stringify({ error: "rate_limited" }), { status: 429 });
  }
  let dto: DonationsDTO;
  const now = Date.now();
  if (good && now - good.at < TTL_MS) {
    dto = good.dto;
  } else if (now - failedAt < RETRY_MS) {
    dto = good?.dto ?? manual();
  } else {
    // uma leitura por vez: dez visitas simultâneas não viram dez rodadas na Alchemy
    inflight ??= refresh().finally(() => {
      inflight = null;
    });
    dto = await inflight;
  }
  return new Response(JSON.stringify(dto), {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, s-maxage=3600, stale-while-revalidate=21600",
    },
  });
}
