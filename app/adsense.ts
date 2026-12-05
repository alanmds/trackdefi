/**
 * Google AdSense — cadastro do site iniciado pelo Alan em 05/12/2026, ao lado
 * dos anúncios A-ADS (`app/ads.ts`), que continuam.
 *
 * Diferente da A-ADS (iframe, sem cookie), o AdSense é um script do Google
 * rodando na nossa página, e os "anúncios automáticos" escolhem sozinhos onde
 * entrar. Por isso o script NÃO carrega na página de carteira (/w/…): lá um
 * anúncio poderia cair entre os cards de posição (regra de tests/ads.test.ts)
 * e o endereço pesquisado está na URL. Sem aviso de consentimento, como o
 * Analytics (decisão do Alan, 05/12/2026).
 *
 * Verificação do site no painel: pela meta tag `google-adsense-account` (em
 * toda página, no layout) ou pelo `public/ads.txt`. O script em si entra pelo
 * `app/ui/AdSenseLoader.tsx`. O ID de editor não é segredo: vai no HTML
 * público e no ads.txt.
 */

/** ID de editor (painel do AdSense › Conta), com o prefixo `ca-` do script */
export const ADSENSE_CLIENT = "ca-pub-4507214025047485";

export const ADSENSE_SRC = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`;

/** linha do ads.txt (formato do IAB; f08c47fec0942fa0 é o ID fixo do Google) */
export const ADSENSE_ADS_TXT = `google.com, ${ADSENSE_CLIENT.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0`;

/** página de carteira (/w/… ou /<idioma>/w/…): sem AdSense */
const WALLET_PATH = /^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?w(?:\/|$)/i;

/** o script do AdSense pode carregar nesta página? */
export function adsenseAllowedOn(pathname: string): boolean {
  return !WALLET_PATH.test(pathname);
}
