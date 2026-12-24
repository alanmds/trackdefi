/**
 * Gorjetas recebidas — lidas da blockchain, sem ninguém atualizar à mão.
 *
 * Decisão do Alan (24/12/2026): a barra "Covered by tips" se atualiza sozinha.
 * O servidor pergunta à Alchemy (`alchemy_getAssetTransfers`, o índice que o
 * RPC dedicado de cada rede já tem) tudo o que ENTROU no endereço de gorjetas —
 * moeda nativa e tokens ERC-20 — e converte para dólar pelo preço ATUAL da
 * DefiLlama. Ou seja: "quanto as gorjetas valem hoje", não o valor do dia em
 * que chegaram.
 *
 * Por que somar as ENTRADAS e não ler o saldo: o Alan pode sacar a carteira
 * sem a barra voltar a zero.
 *
 * Regras de honestidade (o número aparece para o visitante como dinheiro):
 * - Token sem preço confiável NÃO conta. Carteira pública recebe "airdrop" de
 *   token-golpe o tempo todo; contar isso inflaria a barra com lixo. Confiável =
 *   DefiLlama com confiança ≥ MIN_CONFIDENCE, ou, para o que ela não cobre (o
 *   USDC da Base, por exemplo — conferido em 24/12/2026), o par mais líquido
 *   da DexScreener com pelo menos MIN_DEX_LIQUIDITY. Esse piso existe SÓ aqui:
 *   no resto do site o preço aparece como está no mercado (regra do Alan), mas
 *   aqui o número é "dinheiro arrecadado", e pool fajuta de token-golpe não
 *   pode virar doação.
 * - Moeda nativa só conta nas redes listadas em `NATIVE_PRICE` (as outras
 *   ficam de fora até alguém conferir qual é a moeda do gás lá).
 * - A doação de teste do próprio Alan CONTA, de propósito: valor irrelevante,
 *   e prova que a leitura funciona.
 *
 * Gasto de cota: 1 chamada de 120 CU por rede com Alchemy, uma vez a cada
 * TTL da rota (`app/api/donations/route.ts`) — irrelevante perto do resto.
 */

import type { Address } from "viem";
import { CHAINS } from "./chains";
import { alchemyBudgetLeft, chargeAlchemy } from "./alchemy-budget";

/** preço da moeda nativa de cada rede (chave da coins.llama.fi) */
export const NATIVE_PRICE: Record<number, string> = {
  1: "coingecko:ethereum",
  8453: "coingecko:ethereum",
  10: "coingecko:ethereum",
  42161: "coingecko:ethereum",
  130: "coingecko:ethereum",
  57073: "coingecko:ethereum",
  34443: "coingecko:ethereum",
  1868: "coingecko:ethereum",
  1135: "coingecko:ethereum",
  1923: "coingecko:ethereum",
  1750: "coingecko:ethereum",
  4663: "coingecko:ethereum",
  56: "coingecko:binancecoin",
  42220: "coingecko:celo",
  999: "coingecko:hyperliquid",
};

/** abaixo disto a DefiLlama está chutando — e token-golpe costuma cair aqui */
export const MIN_CONFIDENCE = 0.9;
/** liquidez mínima do par da DexScreener para um token entrar na soma */
export const MIN_DEX_LIQUIDITY = 100_000;
/** teto de páginas por rede (1.000 transferências cada): gorjeta não chega nisso */
const MAX_PAGES = 5;

export interface IncomingTransfer {
  chainId: number;
  hash: string;
  /** null = moeda nativa da rede */
  token: string | null;
  raw: bigint;
  decimals: number;
}

type FetchFn = (url: string, init: RequestInit) => Promise<Response>;

type AssetTransfersBody = {
  result?: {
    transfers?: Array<{
      hash?: string;
      category?: string;
      rawContract?: { value?: string | null; address?: string | null; decimal?: string | null };
    }>;
    pageKey?: string;
  };
  error?: { message?: string };
};

/** tudo o que entrou no endereço numa rede — moeda nativa e ERC-20 */
export async function fetchIncoming(
  endpoint: string,
  chainId: number,
  to: Address,
  fetchFn: FetchFn = fetch,
): Promise<IncomingTransfer[]> {
  const out: IncomingTransfer[] = [];
  let pageKey: string | undefined;
  for (let page = 0; page < MAX_PAGES; page++) {
    if (!alchemyBudgetLeft()) throw new Error("orçamento diário da Alchemy esgotado");
    chargeAlchemy("alchemy_getAssetTransfers");
    const r = await fetchFn(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "alchemy_getAssetTransfers",
        params: [
          {
            fromBlock: "0x0",
            toBlock: "latest",
            toAddress: to,
            category: ["external", "erc20"],
            excludeZeroValue: true,
            withMetadata: false,
            maxCount: "0x3e8",
            ...(pageKey ? { pageKey } : {}),
          },
        ],
      }),
      signal: AbortSignal.timeout(15_000),
    });
    const body = (await r.json().catch(() => null)) as AssetTransfersBody | null;
    if (!r.ok || !body) throw new Error(`HTTP ${r.status}`);
    if (body.error) throw new Error(body.error.message ?? "erro do índice");
    for (const t of body.result?.transfers ?? []) {
      const rc = t.rawContract ?? {};
      if (!t.hash || !rc.value) continue;
      let raw: bigint;
      try {
        raw = BigInt(rc.value);
      } catch {
        continue;
      }
      if (raw <= 0n) continue;
      if (t.category === "external") {
        out.push({ chainId, hash: t.hash, token: null, raw, decimals: 18 });
      } else if (t.category === "erc20" && rc.address && rc.decimal) {
        const decimals = Number(BigInt(rc.decimal));
        if (!Number.isInteger(decimals) || decimals < 0 || decimals > 36) continue;
        out.push({ chainId, hash: t.hash, token: rc.address.toLowerCase(), raw, decimals });
      }
    }
    pageKey = body.result?.pageKey;
    if (!pageKey) break;
  }
  return out;
}

/** chave de preço da coins.llama.fi para uma transferência; null = não dá para precificar */
export function priceKey(t: IncomingTransfer): string | null {
  if (t.token === null) return NATIVE_PRICE[t.chainId] ?? null;
  const slug = CHAINS[t.chainId]?.priceSlug;
  return slug ? `${slug}:${t.token}` : null;
}

export interface Quote {
  price: number;
  confidence?: number;
}

/** soma em dólar — só o que tem preço confiável; o resto fica de fora */
export function sumUsd(transfers: readonly IncomingTransfer[], quotes: ReadonlyMap<string, Quote>): {
  usd: number;
  counted: number;
  skipped: number;
} {
  let usd = 0;
  let counted = 0;
  let skipped = 0;
  for (const t of transfers) {
    const key = priceKey(t);
    const q = key ? quotes.get(key.toLowerCase()) : undefined;
    const trusted =
      q !== undefined &&
      Number.isFinite(q.price) &&
      q.price > 0 &&
      // a moeda nativa é chave "coingecko:" — sempre confiável; token precisa da confiança
      (t.token === null || (q.confidence ?? 0) >= MIN_CONFIDENCE);
    if (!trusted) {
      skipped++;
      continue;
    }
    // float só aqui, na borda: é um total para exibir, não um saldo para mover
    usd += (Number(t.raw) / 10 ** t.decimals) * q.price;
    counted++;
  }
  return { usd, counted, skipped };
}

/** preços atuais na coins.llama.fi, com a confiança de cada um */
export async function fetchQuotes(keys: readonly string[], fetchFn: FetchFn = fetch): Promise<Map<string, Quote>> {
  const out = new Map<string, Quote>();
  const unique = [...new Set(keys)];
  for (let i = 0; i < unique.length; i += 60) {
    const group = unique.slice(i, i + 60);
    const r = await fetchFn(`https://coins.llama.fi/prices/current/${group.join(",")}`, {
      signal: AbortSignal.timeout(15_000),
    });
    if (!r.ok) throw new Error(`preços: HTTP ${r.status}`);
    const body = (await r.json()) as { coins?: Record<string, { price?: number; confidence?: number }> };
    for (const [k, c] of Object.entries(body.coins ?? {})) {
      if (typeof c.price === "number") out.set(k.toLowerCase(), { price: c.price, confidence: c.confidence });
    }
  }
  return out;
}

type DexPairLite = {
  baseToken?: { address?: string };
  quoteToken?: { address?: string };
  priceUsd?: string;
  priceNative?: string;
  liquidity?: { usd?: number };
};

/**
 * Puro: das respostas da DexScreener, o preço de cada token pedido pelo par
 * mais líquido — e só se esse par tiver pelo menos MIN_DEX_LIQUIDITY.
 */
export function dexQuotes(pairs: readonly DexPairLite[], wanted: readonly string[]): Map<string, number> {
  const alvo = new Set(wanted.map((a) => a.toLowerCase()));
  const best = new Map<string, { liq: number; usd: number }>();
  for (const p of pairs) {
    const liq = p.liquidity?.usd ?? 0;
    const baseUsd = Number(p.priceUsd);
    const native = Number(p.priceNative);
    if (!(liq >= MIN_DEX_LIQUIDITY) || !Number.isFinite(baseUsd) || baseUsd <= 0) continue;
    const base = p.baseToken?.address?.toLowerCase();
    const quote = p.quoteToken?.address?.toLowerCase();
    const cands: [string, number][] = [];
    if (base && alvo.has(base)) cands.push([base, baseUsd]);
    if (quote && alvo.has(quote) && Number.isFinite(native) && native > 0) cands.push([quote, baseUsd / native]);
    for (const [a, usd] of cands) {
      const cur = best.get(a);
      if (!cur || liq > cur.liq) best.set(a, { liq, usd });
    }
  }
  return new Map([...best].map(([a, v]) => [a, v.usd]));
}

/** preços da DexScreener (com o piso de liquidez) para tokens de UMA rede */
async function fetchDexQuotes(dexSlug: string, tokens: readonly string[], fetchFn: FetchFn): Promise<Map<string, number>> {
  const out = new Map<string, number>();
  for (let i = 0; i < tokens.length; i += 30) {
    const group = tokens.slice(i, i + 30);
    const r = await fetchFn(`https://api.dexscreener.com/tokens/v1/${dexSlug}/${group.join(",")}`, {
      signal: AbortSignal.timeout(15_000),
    });
    if (!r.ok) throw new Error(`DexScreener: HTTP ${r.status}`);
    const body = (await r.json()) as unknown;
    for (const [a, usd] of dexQuotes(Array.isArray(body) ? (body as DexPairLite[]) : [], group)) out.set(a, usd);
  }
  return out;
}

export interface DonationsReading {
  raisedUsd: number;
  /** redes lidas com sucesso (as que têm Alchemy configurada) */
  chains: number;
  /** redes cuja leitura falhou — o total delas ficou de fora */
  failedChains: number;
  /** transferências que entraram na soma / que ficaram de fora (sem preço confiável) */
  counted: number;
  skipped: number;
}

/**
 * Lê as gorjetas em todas as redes EVM com Alchemy. Uma rede que falha fica de
 * fora e é contada em `failedChains` — quem chama decide se aceita um total
 * parcial (a rota só aceita se ele não for MENOR que a última leitura boa:
 * dinheiro não pode parecer sumir). `endpoints` vazio = não há o que ler aqui
 * (computador do dono sem chaves) → null.
 */
export async function readDonations(
  address: Address,
  endpoints: ReadonlyArray<{ chainId: number; url: string }>,
  fetchFn: FetchFn = fetch,
): Promise<DonationsReading | null> {
  if (endpoints.length === 0) return null;
  const settled = await Promise.allSettled(endpoints.map((e) => fetchIncoming(e.url, e.chainId, address, fetchFn)));
  const ok = settled.filter((s): s is PromiseFulfilledResult<IncomingTransfer[]> => s.status === "fulfilled");
  if (ok.length === 0) throw (settled[0] as PromiseRejectedResult).reason;
  const transfers = ok.flatMap((s) => s.value);
  const keys = transfers.map(priceKey).filter((k): k is string => k !== null);
  const quotes = keys.length > 0 ? await fetchQuotes(keys, fetchFn) : new Map<string, Quote>();

  // segunda fonte: tokens que a DefiLlama não precificou com confiança
  const missing = new Map<number, Set<string>>();
  for (const t of transfers) {
    if (t.token === null) continue;
    const q = quotes.get((priceKey(t) ?? "").toLowerCase());
    if (q && (q.confidence ?? 0) >= MIN_CONFIDENCE) continue;
    if (!CHAINS[t.chainId]?.dexSlug) continue;
    (missing.get(t.chainId) ?? missing.set(t.chainId, new Set()).get(t.chainId)!).add(t.token);
  }
  for (const [chainId, tokens] of missing) {
    try {
      const dex = await fetchDexQuotes(CHAINS[chainId].dexSlug!, [...tokens], fetchFn);
      for (const [a, usd] of dex) quotes.set(`${CHAINS[chainId].priceSlug}:${a}`, { price: usd, confidence: 1 });
    } catch {
      /* sem a segunda fonte: esses tokens ficam de fora da soma (nunca estimados) */
    }
  }

  const { usd, counted, skipped } = sumUsd(transfers, quotes);
  return { raisedUsd: usd, chains: ok.length, failedChains: settled.length - ok.length, counted, skipped };
}
