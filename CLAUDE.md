# trackdefi — contexto do projeto (para o Claude Code)

Rastreador público e read-only de posições em pools de liquidez: cola o
endereço da carteira (0x…), sem login, e vê todas as posições. **NO AR:**
https://trackdefi.app (domínio próprio desde ~24/07/2026; `www`,
`trackdefi.xyz` e `trackdefi.vercel.app` redirecionam 308 para ele) · repo:
https://github.com/alanmds/trackdefi (push na `main` → deploy automático).
**Hospedagem: Hostinger** (app web Node.js, servidor na Holanda) desde
15/11/2026; o DNS do `.app` e os redirecionamentos 308 continuam na Vercel.
Ver `DEPLOY.md` e `privado/INFRA_E_DOMINIO.md`.

⚠️ **Configuração de painel não vive no repo.** Domínio, variáveis de
ambiente (`NEXT_PUBLIC_SITE_URL`, `TRACKDEFI_PRODUCTION`, RPCs) — tudo isso só
existe no hPanel da Hostinger (DNS e redirects: Vercel) e não chega aqui por
git nem pelo Drive. Na dúvida sobre o que está
valendo, ler o site (`/robots.txt`, `/sitemap.xml`) ou rodar
`npx tsx poc/validate-live.ts <URL>`. Pendências em `privado/PENDENCIAS.md` (a §0 é a revisão mais recente e o que é urgente: **cota da Alchemy**, 17/11/2026).

**Respostas ao Alan: objetivas.** Responder só o que foi perguntado, na primeira
linha, em poucas frases. Sem contexto, alternativas ou explicação que ele não pediu.

Idioma de trabalho: **português**. Site: **inglês** (padrão, sem prefixo na URL)
e **português do Brasil** (`/pt-br`) — ver "Idiomas" abaixo. Windows.

## Ambiente
**Perfil do dono, nomes dos computadores e caminhos das pastas ficam em
`privado/AMBIENTE.md`** (fora do GitHub — este arquivo é público), importado
aqui:

@privado/AMBIENTE.md

Se o import não carregou (clone novo, antes do `npm run retomar`), ler
`privado/AMBIENTE.md` à mão antes de falar de pastas.

- **2 computadores, nomes fixos: "Computador 1" e "Computador 2"** — nunca
  "aqui" ou "neste PC".
- **Backup no Google Drive.** Após CADA modificação, espelhar a pasta local
  no backup — usar `npm run salvar` (scripts/salvar.cmd). O backup guarda
  também `ebook/`, `backups/`, `gemini/` (que ficam fora do GitHub).
- **Troca de computador:** `npm run retomar` ao chegar (git pull + npm
  install + pastas privadas do Drive); `npm run salvar` ao sair. O código
  viaja pelo **GitHub** (não pelo Drive). Ver `privado/COMO_RETOMAR.md`.
- ARMADILHA: **não rodar `npm` dentro do Google Drive** — o `npm install` do
  zero falha lá (erros `TAR_ENTRY_ERROR` na extração paralela) e o Drive não
  aceita junction/symlink. Por isso trabalha-se no disco local e o Drive é só
  backup.
- Caminho tem espaços ("Claude aplicacoes") → no Windows, alguns comandos
  precisam de aspas ou do caminho curto 8.3 (o `.claude/launch.json` já usa).
- Trabalho remoto / outro PC: `git clone` para uma pasta LOCAL + `npm
  install`. Ver `privado/COMO_RETOMAR.md`.

## Leia primeiro (a memória real do projeto)
- `NOTES-progresso.md` (raiz, gitignored) — **o primeiro a ler ao retomar**:
  o que está em curso, o que já foi feito e o próximo passo. O laptop do
  Computador 2 desliga sem aviso; este arquivo é o que salva a sessão.
- `privado/PENDENCIAS.md` — o que o Alan adiou, por tópico. Ler ao retomar e
  perguntar se algo dali entra na sessão.
- `privado/PLANO_DE_TRABALHO.md` — histórico de todas as fases/expansões e
  decisões.
- `privado/PLAYBOOK_EXPANSAO.md` — receitas para adicionar rede/protocolo
  (Receita A = ecossistema Sugar; Receita B = Uniswap) e o estado de cada
  melhoria mapeada.
- `privado/INFRA_E_DOMINIO.md` — domínio, DNS, variáveis de ambiente e contas:
  tudo que só existe em painel e não viaja por git. **Tem regras com prazo.**
- `privado/TRAFEGO_ORGANICO.md` — **como o site ganha visitantes**: o estado
  de cada canal de divulgação (GitHub, Base, Reddit, listas, redes sociais),
  o material pronto e as regras verificadas. É o arquivo único desse assunto.
- `privado/SEO.md` — **estratégia** de SEO (objetivo, personas, mapa de
  termos, on-page, ferramentas, medição). Estado em 06/08/2026: **S0
  encerrada** (site indexado), **S1 e S2 congeladas** a pedido do Alan,
  **distribuição é a frente da vez**.
- `ebook/` (gitignored, local) — plano de monetização (material interno).

## Estado atual
**Não repetir aqui número nem lista de redes/protocolos** — envelhece calado
(este parágrafo dizia "15 redes" quando já eram 17). A fonte única é
`NETWORKS` e `COVERAGE` em `app/site.ts`; o que está no ar e o que vem depois
está no `/roadmap`; a fila de expansão em `privado/PENDENCIAS.md` §4.
**Nenhum texto do site escreve nome de rede à mão** — tudo sai de `NETWORKS`
em `app/site.ts`, com teste que impede envelhecer.

**Ao mexer em rede, protocolo, funcionalidade ou ferramenta: seguir
`privado/CHECKLIST_ATUALIZACAO.md`** — a lista de TODOS os lugares que
precisam mudar junto (código, textos nos idiomas, roadmap, changelog,
sitemap, README, `.env.example`, `DEPLOY.md`, painéis, textos prontos de
divulgação e documentos privados).

## Idiomas (i18n) — desde 30/09/2026
O site fala **inglês** (padrão, URL sem prefixo: `/roadmap`) e **pt-BR**
(`/pt-br/roadmap`). A meta é muitos idiomas, então a estrutura já é de N:
- Páginas vivem em `app/[lang]/…`; `proxy.ts` reescreve `/x` → `/en/x` e
  redireciona `/en/x` → `/x` (as URLs já indexadas não mudam).
- **Texto nenhum fica em componente ou página.** Tudo mora em
  `app/i18n/messages/<idioma>/`: `ui.ts` (o que o navegador lê), `pages.ts`
  (páginas e metadados, só servidor) e `changelog.ts` (traduções por `id`).
  O inglês é o idioma-mãe: o TypeScript obriga os outros a ter as mesmas chaves.
- Marcadores nos textos: `{valor}`, `<b>…</b>`/`<link>…</link>` (função `rich`),
  plural `{ one, other }` (função `pl`). Link interno sempre por
  `localePath(lang, "/x")`; número/data sempre por `ui/format.ts` com o idioma.
- **Mudança que o usuário percebe = texto novo em TODOS os idiomas, no mesmo
  commit.** Entrada nova em `app/changelog.ts` (em inglês, com `id`) exige a
  tradução em cada `messages/<idioma>/changelog.ts`; `tests/i18n.test.ts`
  quebra se faltar, se perder um `{valor}` ou se o glossário citar um rótulo
  diferente do que a tela mostra.
- Idioma novo: linha em `LOCALES` e `GRAMMAR` (`app/i18n/config.ts`), pasta
  `messages/<código>/`, registro em `app/i18n/get.ts`, lista de palavras de
  golpe em `tests/i18n.test.ts` (frases de doação). Sitemap, hreflang, robots e
  seletor de idioma saem da lista. Fonte nova só para alfabeto não latino.
- Tradução é feita pelo Claude e **vai ao Alan antes do push** quando toca
  privacidade, dinheiro ou promessa pública (sem token, somente leitura, gorjetas).

## Stack e arquitetura
- Next.js (App Router) + TypeScript + viem. Preços: DefiLlama. Deploy: Hostinger
  (build com `next build --webpack` — o servidor não roda o Turbopack; não tirar).
- **Regra anti-retrabalho:** todo código de protocolo vive atrás de
  `ProtocolAdapter` (`core/types.ts`). Rede/protocolo novo = adapter/config
  novos no `core/adapters/registry.ts`; API/UI/preços não mudam.
- `core/` = motor puro e testável; `app/` = site + `/api/positions`.
- Dinheiro em **BigInt** no core; float só na borda de exibição.

## Convenções invioláveis
1. **Publicar (git push) só com aprovação do Alan** — push vai direto para
   produção. Antes de publicar: `npm run typecheck && npm test && npm run build`.
2. Depois de cada deploy: `npx tsx poc/validate-live.ts https://trackdefi.app`.
2b. **Mudança que o usuário percebe = entrada nova em `app/changelog.ts`**, no
   MESMO commit (e a tradução dela em cada idioma — ver "Idiomas"). É de lá que saem a página `/changelog`, a linha "Updated …"
   da home e o rodapé do `/roadmap` — um log que para de crescer diz ao
   visitante que o site parou. Data = o dia em que foi AO AR; texto para o
   usuário, não para quem programa (tem teste barrando texto de commit).
3. Nova rede/protocolo: **PoC primeiro** (script em `poc/`) antes de tocar no
   site; confirmar endereços na doc OFICIAL, nunca de memória.
4. **TypeScript fixado em 5.x** — TS 7 quebra a integração do Next 16.
5. Preço tem chave multi-rede `chainId:endereço` (WETH tem o mesmo endereço
   em várias redes). Nunca inventar preço: sem preço → mostra "—".
6. Gitignored de propósito: `privado/`, `backups/`, `ebook/`, `gemini/` e
   `SEO.md`. **Todo arquivo confidencial novo vai em `privado/`** — nunca na
   raiz (o repo é PÚBLICO). Essas pastas sincronizam entre computadores via
   Drive (`npm run salvar` / `npm run retomar`), não via git.

## Comandos
- `npm run dev` (lento p/ varredura) · `npm run build && npm run start` (mede
  velocidade real) · `npm test` · `npm run typecheck`
- `npm run horas` — soma as horas de trabalho e atualiza `app/custos-total.json` (a faixa de custo do site)
  - **Em sessão na nuvem**: rodar no fim da sessão. Lá ele só exporta os horários para
    `privado/horas/nuvem-*.json`; enviar esse arquivo pelo conector do Google Drive para
    `Meu Drive/Claude aplicacoes/trackdefi/privado/horas` (seguir o caminho desde a raiz:
    o Drive tem cópias antigas da pasta). Nunca commitar. O `npm run retomar` traz para o
    computador e o `npm run horas` de lá soma.
- `npm run salvar` / `npm run retomar` — backup no Drive / ao trocar de computador
- `npm run poc -- 0xENDERECO` — imprime posições (todas as redes)
- `npx tsx poc/validate-batch.ts` — bateria de validação (rodar antes de release)
- Deploy = `git push` (a Hostinger republica sozinha em ~2 min; logs em hPanel → Implantações)
