/**
 * Log de atualizações em português do Brasil, por `id` (ver `app/changelog.ts`).
 * Mesmas regras do inglês: texto para o USUÁRIO, título até 70 caracteres, e
 * nome de rede ESCRITO À MÃO de propósito (cada entrada é um fato datado).
 */

import type { ChangelogTranslations } from "../../get";

const changelog: ChangelogTranslations = {
  "demo-wallet-aero": {
    title: "Nova carteira de demonstração, com tudo dentro da faixa",
    body: "O link \"Experimente uma carteira de demonstração\" agora abre uma carteira com posições na Uniswap v3 em Base e Unichain, todas dentro da faixa e rendendo taxas. A anterior tinha saído da faixa e já não mostrava bem o que o trackdefi lê.",
  },
  "cost-and-tips-meter": {
    title: "Quanto o trackdefi custa e quanto as gorjetas já cobriram",
    body: "A faixa no topo da página de carteira agora mostra quanto custou construir e manter o site até aqui, e quanto disso as gorjetas já cobriram. Quem volta com frequência também pode ver um recado curto pedindo uma gorjeta, no máximo uma vez por mês. Ele fica num canto, nunca cobre as suas posições e fecha com um clique.",
  },
  "superseed-retired": {
    title: "Superseed removida: a rede parou de responder",
    body: "A rede da Superseed parou de responder, então nenhuma carteira pode mais ser lida lá e toda busca mostrava um aviso sobre isso. Ela saiu da lista de redes aceitas e pode voltar se a rede voltar. As posições nas outras redes da Velodrome não mudam.",
  },
  "ai-assistants-mcp": {
    title: "Assistentes de IA podem consultar as posições de uma carteira",
    body: "Assistentes compatíveis com MCP (o Model Context Protocol) agora podem pedir ao trackdefi todas as posições em pools de liquidez de um endereço e recebem os mesmos números, somente leitura, que você vê na página. Sem chave nem cadastro, e com os mesmos limites do site.",
  },
  "about-contact-terms": {
    title: "Páginas de sobre, contato e termos",
    body: "Quem mantém o trackdefi, como ele se paga e como falar com a gente agora têm páginas próprias, junto com os termos de uso. Os links ficam no rodapé de toda página.",
  },
  "slow-fee-measurement-deadline": {
    title: "Carteiras em redes lentas carregam em vez de falhar",
    body: "Algumas carteiras terminavam num erro de tempo esgotado depois de uma longa espera, mesmo com as posições já lidas: medir as taxas ao vivo numa rede lenta demorava demais. Agora essa medição tem um limite de tempo próprio. Quando ele acaba, as posições aparecem do mesmo jeito, com a taxa estimada a partir dos dados do pool inteiro e um aviso dizendo isso.",
  },
  "exchange-tracker-pages": {
    title: "Uma página por corretora: Uniswap, Aerodrome, PancakeSwap, Orca",
    body: "Quatro páginas novas dizem exatamente o que o trackdefi lê em cada família de corretora, em quais redes, e o que ainda não faz: Uniswap, Aerodrome junto com Velodrome e Aero, PancakeSwap e Orca. Cada uma tem o próprio campo de busca e responde às perguntas mais comuns sobre aquela corretora.",
  },
  "share-wallet-simulate-pool": {
    title: "Compartilhe a página da carteira e simule um pool pelo card",
    body: "A página da carteira ganhou o botão Compartilhar: no celular ele abre o menu de compartilhamento do aparelho, nos outros copia o link, e a prévia do link agora diz de quem são as posições em vez de repetir a home. Cada card de posição também leva ao simulador de APR com aquele pool já carregado. Esse link leva só o endereço do pool, nunca o da carteira.",
  },
  "defi-search-wording": {
    title: "Mais fácil de achar: a home agora diz \"rastreador DeFi\"",
    body: "O título, a descrição e a introdução da home agora chamam o trackdefi pelo nome que a maioria procura, um rastreador DeFi grátis de carteiras para pools de liquidez, e o título do roadmap diz a que rastreador ele pertence. Nada muda no funcionamento do app.",
  },
  "aero-positions": {
    title: "Posições da Aero em seis redes",
    body: "O trackdefi agora lê a Aero, a fusão da Aerodrome com a Velodrome, na Base, Optimism, Ethereum, Arbitrum, Ink e Robinhood Chain: posições concentradas que estão na sua carteira ou em stake num gauge, com quantidades, faixa de preço e taxas pendentes. As posições em stake mostram o xAERO que já renderam, valorizado ao preço do AERO (o xAERO é resgatável 1:1 por AERO). As taxas das posições em stake vão para os votantes, então não aparecem ali. Os locks em sAERO ainda não são lidos.",
  },
  "big-wallets-partial-read": {
    title: "Carteiras muito grandes agora recebem resposta, não erro",
    body: "Carteiras com milhares de posições, em geral robôs, terminavam num erro de tempo esgotado depois de uma longa espera. Agora cada etapa tem um limite de tempo: o trackdefi mostra o que conseguiu ler, diz o que está faltando e por quê, e pula os extras lentos (taxas ao vivo e a segunda fonte de preços) em carteiras com mais de 1.000 posições. Carteiras normais não são afetadas.",
  },
  "top-100-positions": {
    title: "Carteiras agora listam as 100 maiores posições",
    body: "Uma carteira com centenas de posições, em geral um robô, agora mostra as 100 maiores por valor em vez de 200, o que deixa a página mais leve. Os totais no topo continuam somando todas as posições, e uma linha acima da lista diz quantas aparecem de quantas.",
  },
  "uniswap-v4-more-networks": {
    title: "Uniswap v4 em mais quatro redes",
    body: "O trackdefi agora lê posições da Uniswap v4 na Ethereum, Base, Optimism e Arbitrum, além da BNB Chain e da Robinhood Chain. Você vê as quantidades, a faixa de preço e as taxas de swap prontas para coletar. Posições em pools com hook levam um aviso, porque um hook pode pagar recompensas que a estimativa não enxerga. Posições encerradas ficam ocultas, como na Uniswap.",
  },
  "classic-pools-v2": {
    title: "Pools clássicos na Uniswap, SushiSwap e PancakeSwap",
    body: "O trackdefi agora lê os pools clássicos (v2) de mais três corretoras: Uniswap v2 na Ethereum, Base, Arbitrum, Optimism, BNB Chain, Unichain e Robinhood Chain; SushiSwap v2 na Ethereum, Base, Arbitrum, Optimism e BNB Chain; PancakeSwap v2 na BNB Chain, Ethereum e Base. Uma posição clássica é um token na sua carteira, então aparece com quantidades e valor, mais o APR médio do pool quando a DefiLlama tem um. As taxas de swap já estão dentro das quantidades, então não há nada pendente para coletar. Tokens de LP depositados numa fazenda (farm) não aparecem.",
  },
  "simulator-uniswap-v4": {
    title: "Simulador de APR agora aceita pools da Uniswap v4",
    body: "Cole o ID de um pool da Uniswap v4 na BNB Chain ou na Robinhood Chain — o código 0x comprido no link do pool no app da Uniswap — e o simulador de APR mede as taxas na blockchain como em qualquer outro pool. Pools com hook ganham um aviso: um hook pode cobrar ou pagar valores que a estimativa não vê.",
  },
  "simulator-classic-pools": {
    title: "Simulador de APR agora cobre pools clássicos",
    body: "O simulador de APR agora também atende os pools clássicos (stable e volatile) da Aerodrome e da Velodrome. Eles não têm faixa de preço, então ele mostra o que o pool pagou em taxas nas últimas 24 horas e 15 minutos, aplicado ao seu valor. Na descoberta de pares, esses pools agora também têm o botão Simular; os que o simulador ainda não atende mostram “Em breve”.",
  },
  "pair-finder": {
    title: "Novidade: descoberta de pares",
    body: "A segunda ferramenta da seção Ferramentas. Filtre milhares de pools das corretoras que o trackdefi lê por APR, volume de 24 horas, TVL e market cap do token menor, e ordene por qualquer um deles. O APR ali é a média do pool informada pela DefiLlama — a página avisa —, e o botão Simular em cada pool concentrado abre o pool no simulador de APR, para ver quanto uma faixa específica renderia.",
  },
  "apr-simulator": {
    title: "Novidade: simulador de APR",
    body: "Uma seção nova, Ferramentas, ao lado da logo. A primeira ferramenta, o simulador de APR, recebe um pool, um valor e uma faixa de preço e mostra quanto a posição renderia dentro da faixa — taxas medidas no próprio pool nas últimas 24 horas e 15 minutos, mais as emissões —, quanto dos últimos 7 dias o preço passou dentro da faixa e em que o seu depósito se transforma em cada borda.",
  },
  "night-theme": {
    title: "Tema noturno",
    body: "O trackdefi agora tem um visual escuro, para a noite. Ele segue sozinho a configuração do seu aparelho, e o botão de lua/sol no topo troca entre dia e noite quando você quiser — a escolha fica guardada neste navegador.",
  },
  "aero-launch": {
    title: "Aerodrome e Velodrome depois do lançamento do Aero",
    body: "A Aerodrome e a Velodrome se fundiram no Aero. As posições em stake agora mostram as emissões como encerradas, e as carteiras com posições lá ganham um aviso explicando o que mudou. As posições no próprio Aero ainda não são lidas.",
  },
  "sushiswap-v3": {
    title: "SushiSwap v3 em cinco redes",
    body: "O trackdefi agora lê a SushiSwap v3 na Ethereum, Optimism, BNB Chain, Base e Arbitrum One: posições concentradas com quantidades, faixa de preço e taxas pendentes, e o que cada uma está rendendo em taxas agora. As recompensas extras da SushiSwap pagas fora da blockchain (pelo Merkl) não aparecem.",
  },
  "home-network-logos": {
    title: "Logos das redes na página inicial",
    body: "A página inicial agora mostra o logo de cada rede que o trackdefi lê. Passe o mouse sobre uma — ou toque nela no celular — para ver o nome e as corretoras lidas ali; depois passe o mouse sobre o logo de uma corretora para ver o nome dela.",
  },
  "solana-orca": {
    title: "Solana, com a Orca",
    body: "O trackdefi agora lê a Solana — cole um endereço Solana na mesma caixa de busca. As posições da Orca mostram quantidades, faixa de preço, status dentro da faixa, taxas pendentes e recompensas do pool. O que uma posição rende agora é uma estimativa a partir da média do pool e da fatia da posição na liquidez ativa, porque as medições de 24 horas e 15 minutos feitas nas outras redes ainda não existem na Solana.",
  },
  "ads-keep-it-free": {
    title: "Anúncios discretos agora ajudam a manter o trackdefi grátis",
    body: "Alguns espaços de anúncio, sempre identificados, agora ajudam a pagar servidores e nós de blockchain, para o trackdefi continuar grátis, somente leitura e sem cadastro. Gorjetas continuam bem-vindas e sempre opcionais.",
  },
  "pancake-v3-ethereum-base-arbitrum": {
    title: "PancakeSwap v3 na Ethereum, Base e Arbitrum",
    body: "O trackdefi agora lê a PancakeSwap v3 também na Ethereum, Base e Arbitrum One, com a mesma profundidade da BNB Chain: posições concentradas com quantidades, faixa de preço e taxas pendentes. As posições em stake nas farms da PancakeSwap também aparecem, com o CAKE a resgatar e o que cada uma está rendendo em CAKE agora. O contrato da farm e o token CAKE não são os mesmos em todas as redes, e cada um é lido onde mora.",
  },
  "uniswap-v4-bnb": {
    title: "Uniswap v4 na BNB Chain",
    body: "O trackdefi agora lê a Uniswap v4 também na BNB Chain: posições concentradas com quantidades, faixa de preço e taxas pendentes. Esses pools vivem num contrato só e por isso não podiam ser listados por carteira nesta rede antes — carteiras que os têm agora os mostram como qualquer outra posição.",
  },
  "uniswap-v3-unichain-bnb": {
    title: "Uniswap v3 na Unichain e na BNB Chain",
    body: "O trackdefi agora lê a Uniswap v3 também na Unichain e na BNB Chain: posições concentradas com quantidades, faixa de preço e taxas pendentes, e o que cada uma está rendendo em taxas agora.",
  },
  "hyperevm-ramses": {
    title: "HyperEVM, com a Ramses e as recompensas em RAM",
    body: "O trackdefi agora lê a HyperEVM. As posições da Ramses ali mostram quantidades, faixa de preço e taxas pendentes, mais o RAM que ganham: a Ramses paga RAM a toda posição dentro da faixa num pool com gauge, sem precisar de stake, então cada uma mostra o RAM a resgatar e o que está rendendo em RAM agora. Na maioria desses pools as taxas de swap vão para quem vota com RAM, então as taxas aparecem como 0% ali — é o número real.",
  },
  "emissions-uncapped": {
    title: "Emissões mostram o ritmo real, com dólares por dia",
    body: "A linha de emissões do Rendendo agora escondia qualquer ritmo acima de 1.000% ao ano. Agora ela mostra sempre o que o gauge está pagando à sua posição neste momento, por mais alto que seja, com quantos dólares por dia isso dá no ritmo atual logo ao lado.",
  },
  ramses: {
    title: "Ramses na Robinhood Chain",
    body: "O trackdefi agora lê a Ramses na Robinhood Chain, onde está a maior parte da liquidez dela: posições concentradas com quantidades, faixa de preço e taxas pendentes. A HyperEVM, onde a Ramses paga recompensas em RAM, é a próxima no roadmap.",
  },
  "bnb-pancakeswap-v3": {
    title: "BNB Chain e PancakeSwap v3, com as posições em stake",
    body: "O trackdefi agora lê a PancakeSwap v3 na BNB Chain: posições concentradas com quantidades, faixa de preço e taxas pendentes. As posições em stake nas farms da PancakeSwap também aparecem, com o CAKE pendente e o que estão rendendo em CAKE agora.",
  },
  portuguese: {
    title: "O trackdefi agora fala português",
    body: "O site inteiro — páginas de carteira, glossário, roadmap e este log — agora está disponível em português do Brasil, com números e datas no formato brasileiro. Use o seletor de idioma no topo de qualquer página. Mais idiomas virão.",
  },
  "range-distance": {
    title: "Quanto o preço está longe de cada extremo da sua faixa",
    body: "Sob cada ponta da barra da faixa de preço agora aparece quanto o preço precisa se mover, a partir de agora, para chegar até ela — por exemplo −8,03% à esquerda e +32,48% à direita. Quando uma posição está fora da faixa, os mesmos números mostram a distância para o preço voltar a entrar.",
  },
  "no-token": {
    title: "Sem token, sem pré-venda, sem airdrop",
    body: "Alguns projetos cripto com nomes parecidos com o nosso vendem tokens. O trackdefi não tem nenhum, e isso agora está escrito no site: é um rastreador gratuito e somente leitura, sem nada para comprar, resgatar ou conectar. Se alguém lhe oferecer um token ou airdrop do trackdefi, é golpe.",
  },
  "uniswap-v3-newest-nfts": {
    title: "Uniswap v3: carteiras com milhares de NFTs não aparecem mais vazias",
    body: "Bots e traders ativos podem ter milhares de NFTs de posição. Antes líamos só os 1.000 mais antigos, que costumam estar quase todos encerrados, então uma carteira com posições abertas podia aparecer sem nenhuma. Agora lemos primeiro os 1.000 mais recentes.",
  },
  "cost-in-the-open": {
    title: "Quanto custa construir o trackdefi, às claras",
    body: "Uma faixa no topo de todas as páginas agora mostra quantas horas de trabalho e quantos dólares o site consumiu até agora, com o endereço para gorjetas ao lado. As gorjetas são opcionais — o rastreador continua gratuito e somente leitura de qualquer jeito.",
  },
  "superchain-five-more": {
    title: "Mais cinco redes: Lisk, Swell, Metal L2, Superseed e Celo",
    body: "Posições da Velodrome na Lisk, Swell, Metal L2, Superseed e Celo agora também aparecem — as em stake incluídas, com as emissões pendentes de XVELO. Isso completa a implantação da Velodrome na Superchain. Onde dados públicos de preço ainda não chegam (Swell, Metal L2, Superseed), os valores em dólar são lidos dos próprios pools dessas redes.",
  },
  "dexscreener-pool-prices": {
    title: "Ainda menos \"—\": DexScreener e preços de pools em toda a rede",
    body: "Quando a DefiLlama não tem preço para um token, agora consultamos também a DexScreener. Se nenhuma das duas tem, o preço vem de qualquer pool da mesma rede que negocie o token — não só o pool da posição — então recompensas como o XVELO também ganham valor em dólar. O ETH empacotado nas redes da Superchain é precificado como ETH, já que é trocável um por um. Preços lidos de um pool mantêm o sublinhado pontilhado.",
  },
  "prices-from-the-pool": {
    title: "Menos \"—\": preços tirados do próprio pool",
    body: "Quando nossa fonte de preços não cobre um token, mas o outro token do par tem preço, o que falta agora vem do próprio pool da posição — então mais posições mostram um valor em dólar em vez de \"—\". Esses valores têm um sublinhado pontilhado: toque ou passe o mouse para ver de onde veio o preço. É o preço real do pool, mostrado como é, mesmo quando um pool pequeno precifica um token diferente de outros mercados.",
  },
  feedback: {
    title: "Envie seu feedback",
    body: "Achou uma posição que não mostramos, quer uma rede adicionada ou viu um número que parece errado? Agora há um link de Feedback no rodapé de todas as páginas. Toda mensagem é lida por uma pessoa — deixe um e-mail se quiser resposta.",
  },
  "phone-summary": {
    title: "Um resumo da carteira mais compacto no celular",
    body: "No celular, os totais no topo de uma carteira agora ficam dois a dois em vez de empilhados, então sua primeira posição aparece sem precisar rolar. E um link \"O que significam estes números?\" logo abaixo abre o glossário.",
  },
  "demo-wallet": {
    title: "Uma nova carteira de demonstração",
    body: "O link \"Experimente uma carteira de demonstração\" agora abre uma carteira que mostra o que o trackdefi faz de melhor: posições em quatro redes na Uniswap e na Aerodrome, as em stake nos gauges incluídas, com medições de taxas ao vivo e recompensas a resgatar.",
  },
  "tap-tips": {
    title: "As explicações abrem com um toque no celular",
    body: "Os detalhes por trás dos números — o que compõe o Rendendo agora, por que um preço aparece como \"—\", o que significa o status de um lock — só apareciam quando o mouse passava por cima, algo que o celular não faz. Agora um toque os abre no pé da tela. Os cards também cabem em iPhones com zoom de tela maior, e números longos não viram mais links de telefone no Safari.",
  },
  glossary: {
    title: "Um glossário para cada número da página",
    body: "Não sabe o que é \"Rendendo agora\", \"Em stake no gauge\" ou uma faixa de preço como USDC/WETH? O novo glossário explica cada rótulo e valor da página de uma carteira em linguagem simples, na ordem em que aparecem na tela. Ele tem link no rodapé de todas as páginas.",
  },
  "warnings-say-what-happened": {
    title: "Avisos que dizem o que aconteceu",
    body: "O aviso amarelo da varredura dizia só que algo tinha dado errado. Agora cada linha diz o quê: uma rede que não respondeu, ou taxas que foram estimadas porque não puderam ser medidas. Ele só sugere atualizar quando atualizar realmente pode ajudar. Um \"—\" onde deveria haver um preço agora se explica quando você passa o mouse por cima: alguns tokens não têm preço confiável, e isso não é um erro. As recompensas a resgatar também pararam de esconder a parte com preço de uma posição só porque um dos tokens não tem preço.",
  },
  "governance-locks": {
    title: "Locks de governança: veAERO e veVELO",
    body: "AERO e VELO bloqueados agora aparecem ao lado das suas posições de LP: quanto está bloqueado, o poder de voto, a data de desbloqueio e o que está à espera de resgate — o rebase semanal mais as taxas e incentivos dos pools em que o lock votou. Um lock vencido é sinalizado como sacável: os tokens continuam nele, livres para sair, e já não votam.",
  },
  tips: {
    title: "Uma forma opcional de apoiar o site",
    body: "O trackdefi é gratuito e continua gratuito — sem conta, sem assinatura. Se ele poupa seu tempo, agora há um endereço para gorjetas no rodapé de todas as páginas, o mesmo em qualquer rede EVM. As gorjetas ajudam a pagar servidores, nós de blockchain e o trabalho de adicionar redes; nada muda para quem não enviar uma.",
  },
  "two-windows": {
    title: "Duas janelas de medição, lado a lado",
    body: "As taxas de swap agora são medidas em 24 horas e em 15 minutos ao mesmo tempo, cada uma com o valor em dólar ganho dentro da janela. Lê-las juntas diz algo que nenhuma diz sozinha: uma janela curta bem acima da longa significa que o pool está movimentado agora, e bem abaixo significa que o movimento já passou. O limite de plausibilidade também saiu das taxas medidas — um pool que realmente paga 2.000% agora mostra 2.000%, e julgar se isso vale o seu dinheiro é com você, não com a gente.",
  },
  "sharper-apr": {
    title: "APR mais preciso para posições concentradas",
    body: "O APR por posição agora é medido estritamente dentro da sua faixa de preço, então as taxas que o pool ganhou enquanto o preço estava fora da sua faixa não contam mais como suas. Faixas estreitas estavam aparecendo várias vezes acima do real. Uma posição recém-aberta também recebe um número de verdade em minutos, em vez de pegar emprestadas as últimas 24 horas do pool.",
  },
  "security-updates": {
    title: "Atualizações de segurança",
    body: "Dependências do framework e de imagens atualizadas para fechar quatro alertas de alta gravidade. Nada muda na tela — é o trabalho pouco glamoroso que mantém um site seguro de visitar.",
  },
  "uniswap-v4-robinhood": {
    title: "Uniswap v4 na Robinhood Chain",
    body: "A v4 guarda todos os pools dentro de um único contrato e não oferece um jeito barato de perguntar quais posições uma carteira possui, e é por isso que a maioria dos rastreadores a ignora. Nós lemos o histórico: posições, quantidades, faixas de preço e taxas pendentes, conferidas com a interface da própria Uniswap até o centavo.",
  },
  "superchain-five-networks": {
    title: "Cinco redes de uma vez: Unichain, Ink, Mode, Soneium e Fraxtal",
    body: "A implantação da Velodrome na Superchain, adicionada de uma só vez porque essas redes compartilham a arquitetura que já líamos. Posições em stake e emissões pendentes incluídas, como em todo lugar.",
  },
  "apr-from-pool": {
    title: "APR lido do próprio pool",
    body: "O APR de taxas agora vem dos acumuladores on-chain do próprio pool, em vez de um conjunto de dados de terceiros. Ele descreve a sua posição, não a média do pool, e funciona em redes que nenhum provedor de dados cobre ainda.",
  },
  "robinhood-chain": {
    title: "Robinhood Chain, a L2 das ações tokenizadas",
    body: "Uniswap v3 na rede onde ações tokenizadas são negociadas. Posições, quantidades, taxas pendentes e status da faixa funcionam — numa rede lançada semanas antes.",
  },
  "own-domain": {
    title: "Domínio próprio: trackdefi.app",
    body: "O site se mudou para o seu próprio endereço, e os links de carteira agora aparecem com um cartão de pré-visualização decente quando você os compartilha.",
  },
  "earning-now": {
    title: "“Rendendo agora” — o APR da sua posição, não o do pool",
    body: "O APR do pool diz o que o dólar médio de um pool rende. O “Rendendo agora” diz o que a sua posição rende: taxas de swap e emissões contadas separadamente, e um 0% honesto quando uma posição concentrada está fora da faixa e não rende nada.",
  },
  "pool-apr": {
    title: "APR do pool em todas as posições",
    body: "Cada posição passou a mostrar o rendimento do pool por trás dela, com média de 30 dias onde dados públicos cobrem — e “—” onde não cobrem, em vez de um palpite.",
  },
  "uniswap-v3-major-networks": {
    title: "Uniswap v3 na Ethereum, Arbitrum e Optimism",
    body: "A mesma integração que rodava na Base, agora nas principais redes.",
  },
  "velodrome-optimism": {
    title: "Velodrome na Optimism",
    body: "A corretora irmã da Aerodrome, e a primeira rede além da Base. Posições em stake nos gauges e emissões pendentes de VELO incluídas.",
  },
  "uniswap-v3-base": {
    title: "Uniswap v3 na Base",
    body: "A segunda corretora: posições concentradas com as taxas pendentes, lidas direto da blockchain.",
  },
  launch: {
    title: "O trackdefi vai ao ar",
    body: "Cole o endereço de uma carteira e veja as posições dela na Aerodrome, na Base — inclusive as em stake nos gauges, que as carteiras e a maioria dos rastreadores deixam de mostrar assim que você faz stake.",
  },
};

export default changelog;
