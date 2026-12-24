import { beforeEach, describe, expect, it } from "vitest";
import { resetAlchemyBudget } from "../core/alchemy-budget";
import { dexQuotes, fetchIncoming, priceKey, readDonations, sumUsd, type IncomingTransfer } from "../core/donations";
import { usdRaised } from "../app/custos";

const ADDR = "0x0a7629b2B98270D824e7aa23e8F5B0BBD88d8228" as const;
const USDC_BASE = "0x833589fcd6edb6e08f4c3c32d4f71b54bda02913";

function res(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

beforeEach(() => resetAlchemyBudget());

describe("gorjetas lidas da blockchain", () => {
  it("lê moeda nativa e ERC-20, pagina e ignora o que não tem valor", async () => {
    const pages = [
      {
        result: {
          transfers: [
            { hash: "0xa", category: "external", rawContract: { value: "0x2386f26fc10000", address: null, decimal: "0x12" } },
            { hash: "0xb", category: "erc20", rawContract: { value: "0x4c4b40", address: USDC_BASE.toUpperCase().replace("0X", "0x"), decimal: "0x6" } },
            { hash: "0xc", category: "erc20", rawContract: { value: "0x0", address: USDC_BASE, decimal: "0x6" } },
          ],
          pageKey: "p2",
        },
      },
      { result: { transfers: [{ hash: "0xd", category: "external", rawContract: { value: "0x1" } }] } },
    ];
    const seen: string[] = [];
    const got = await fetchIncoming("https://alchemy.example", 8453, ADDR, async (_u, init) => {
      seen.push(JSON.parse(String(init.body)).params[0].pageKey ?? "-");
      return res(pages.shift());
    });
    expect(seen).toEqual(["-", "p2"]);
    expect(got).toEqual([
      { chainId: 8453, hash: "0xa", token: null, raw: 10_000_000_000_000_000n, decimals: 18 },
      { chainId: 8453, hash: "0xb", token: USDC_BASE, raw: 5_000_000n, decimals: 6 },
      { chainId: 8453, hash: "0xd", token: null, raw: 1n, decimals: 18 },
    ]);
  });

  it("soma só o que tem preço confiável — token-golpe sem preço fica de fora", () => {
    const t: IncomingTransfer[] = [
      { chainId: 8453, hash: "1", token: null, raw: 10n ** 16n, decimals: 18 }, // 0,01 ETH
      { chainId: 8453, hash: "2", token: USDC_BASE, raw: 5_000_000n, decimals: 6 }, // 5 USDC
      { chainId: 8453, hash: "3", token: "0xdead", raw: 10n ** 30n, decimals: 18 }, // golpe, sem preço
      { chainId: 8453, hash: "4", token: "0xbeef", raw: 10n ** 18n, decimals: 18 }, // preço de baixa confiança
    ];
    const quotes = new Map([
      ["coingecko:ethereum", { price: 2000 }],
      [`base:${USDC_BASE}`, { price: 1, confidence: 0.99 }],
      ["base:0xbeef", { price: 1_000_000, confidence: 0.5 }],
    ]);
    expect(priceKey(t[0])).toBe("coingecko:ethereum");
    expect(priceKey(t[1])).toBe(`base:${USDC_BASE}`);
    const s = sumUsd(t, quotes);
    expect(s.usd).toBeCloseTo(25);
    expect(s.counted).toBe(2);
    expect(s.skipped).toBe(2);
  });

  it("uma rede que falha fica de fora e é contada; todas falhando = erro", async () => {
    const fetchFn = async (url: string) =>
      String(url).includes("falha") ? res({ error: { message: "boom" } }) : res({ result: { transfers: [] } });
    const r = await readDonations(
      ADDR,
      [
        { chainId: 8453, url: "https://ok" },
        { chainId: 10, url: "https://falha" },
      ],
      fetchFn,
    );
    expect(r).toMatchObject({ raisedUsd: 0, chains: 1, failedChains: 1 });
    await expect(readDonations(ADDR, [{ chainId: 10, url: "https://falha" }], fetchFn)).rejects.toThrow("boom");
  });

  it("DexScreener só vale com par líquido (piso contra pool fajuta)", () => {
    const pairs = [
      { baseToken: { address: USDC_BASE }, quoteToken: { address: "0xq" }, priceUsd: "1.0001", priceNative: "1", liquidity: { usd: 5_000_000 } },
      { baseToken: { address: "0xgolpe" }, quoteToken: { address: "0xq" }, priceUsd: "999", priceNative: "1", liquidity: { usd: 2_000 } },
    ];
    const m = dexQuotes(pairs, [USDC_BASE, "0xgolpe"]);
    expect(m.get(USDC_BASE)).toBeCloseTo(1.0001);
    expect(m.has("0xgolpe")).toBe(false);
  });

  it("USDC sem preço na DefiLlama entra pelo par líquido da DexScreener", async () => {
    const fetchFn = async (url: string) => {
      const u = String(url);
      if (u.includes("coins.llama.fi")) return res({ coins: { "coingecko:ethereum": { price: 2000, confidence: 0.99 } } });
      if (u.includes("dexscreener"))
        return res([{ baseToken: { address: USDC_BASE }, quoteToken: { address: "0xq" }, priceUsd: "1", priceNative: "1", liquidity: { usd: 9e6 } }]);
      return res({
        result: {
          transfers: [
            { hash: "0x1", category: "external", rawContract: { value: "0x2386f26fc10000" } },
            { hash: "0x2", category: "erc20", rawContract: { value: "0x4c4b40", address: USDC_BASE, decimal: "0x6" } },
          ],
        },
      });
    };
    const r = await readDonations(ADDR, [{ chainId: 8453, url: "https://alchemy" }], fetchFn);
    expect(r?.raisedUsd).toBeCloseTo(25); // 0,01 ETH × 2000 + 5 USDC
    expect(r?.counted).toBe(2);
  });

  it("sem rede com Alchemy não há leitura", async () => {
    expect(await readDonations(ADDR, [])).toBeNull();
  });

  it("gorjeta pequena aparece com centavos", () => {
    expect(usdRaised("en", 0.37)).toBe("0.37");
    expect(usdRaised("pt-br", 12.5)).toBe("12,50");
    expect(usdRaised("en", 1234.4)).toBe("1,234");
  });
});
