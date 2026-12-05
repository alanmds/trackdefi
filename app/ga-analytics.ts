/**
 * Google Analytics 4 — terceira contagem de visitas, pedida pelo Alan em
 * 05/12/2026, SEM aviso de consentimento (decisão dele). Diferente do
 * Cloudflare, o GA grava cookies (`_ga`, `_ga_<id>`) no navegador.
 *
 * Conta "trackdefi" › propriedade "trackdefi.app" › fluxo da web
 * `https://trackdefi.app`. O ID de medição não é segredo (vai no HTML), por
 * isso fica no código, sem variável de painel. Só carrega no domínio de
 * produção: dev, site de teste e redirecionamentos não contam.
 *
 * A saída do dono (`?notrack=1`, ver `app/analytics-optout.ts`) vale aqui
 * também: aparelho marcado não carrega o script. A navegação interna do Next
 * é medida pela "medição otimizada" do GA4 (mudança de histórico), ligada por
 * padrão no fluxo de dados.
 */

export const GA_MEASUREMENT_ID = "G-FE2NWTTYDK";

/** único endereço em que a tag carrega */
export const GA_HOSTNAME = "trackdefi.app";

export const GA_SCRIPT_SRC = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;

/** a tag entra nesta página? (só no domínio de produção) */
export function gaEnabledOn(hostname: string): boolean {
  return hostname.toLowerCase() === GA_HOSTNAME;
}
