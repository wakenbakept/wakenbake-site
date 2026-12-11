# Alterações

## v0.1.0 · 27/11/2026 · primeira publicação (fase 0)
Aprovada pelo António a 27/11/2026, depois de testar o staging no iPhone.
- Página «em breve» (/) e página do DevFest (/devfest, fora do Google) com lista de espera: Brevo com double opt-in, Turnstile, cópia de segurança no KV e reenvio automático.
- Gancho da lista: «a lista sabe primeiro» (aviso da fornada por email à quinta de manhã, antes dos stories).
- Inventário sem preços (pão de trigo, integral, focaccia; brioche e rolos de canela em breve), eventos e quantidades grandes, «orienta-te» e rodapé com o logo original.
- Pote «a mãe» animado; no telemóvel aparece depois do formulário, para o cartão da lista ficar no primeiro ecrã.
- Página de confirmação, 404 e privacidade (responsável, tabela de tratamentos, quem nos ajuda, direitos, cookies).
- Email de confirmação com o logo e a voz da marca.
- Instagram abre a app no perfil (Android com intent, iPhone com instagram://user).
- Estatística sem cookies (Cloudflare Web Analytics, modo automático); sem aviso de cookies.
- Imagem de partilha (og.png), cabeçalhos de segurança, robots.txt aberto a pesquisa e IA, sitemap, security.txt.
- Na /devfest, «DEVFEST 2026 ↗» liga à página oficial do evento.

## v0.1.1 · 27/11/2026
- Email de confirmação: logo como selo preto com margem. No Gmail do iPhone em modo escuro, o email é invertido para claro e o logo aparecia como um bloco preto cortado.
- Partilha nas redes: imagem própria para a /devfest («já provaste. agora entra na lista») e texto alternativo nas imagens de partilha.
- docs/infra: wakenbake.pt no ar.

## v0.1.2 · 28/11/2026
Depois do DevFest: no sábado, uma inscrição a partir da /devfest ficou presa na verificação anti-robô (a Cloudflare pediu a caixa «confirme que é humano», o formulário esperou 10 segundos e deu erro sem dizer o que fazer).
- O Turnstile carrega quando o formulário aparece no ecrã, não só quando se toca num campo.
- Se a Cloudflare pedir a caixa, o formulário não envia: avisa «falta provares que és humano», marca a caixa e, depois do clique, a inscrição segue sozinha.
- Mensagem de erro anti-robô mais clara.
- «Estás dentro»: o email pode estar nas promoções ou no spam e vem de ola@wakenbake.pt.

## v0.2.0 · por publicar
Depois da auditoria de 11/12/2026 (130 visitas e 7 inscritos em duas semanas; a home estava no Google sem título nem descrição).
- Origem de cada inscrição: o formulário lê os UTM do endereço e o site de onde a pessoa veio e grava no Brevo (FONTE, MEIO, CAMPANHA, REFERENCIA). Sem cookies, nada fica no navegador.
- Página /catering com formulário de pedido (nome, email, telefone opcional, para quando, pessoas, o que precisas). O pedido chega por email a ola@ (responder vai direto para a pessoa) e o contacto fica na lista «Pedidos de eventos (sem newsletter)» do Brevo. Caixa opcional para entrar também na lista de espera. Se o Brevo falhar, o pedido fica guardado e é reenviado.
- Página /pedido-recebido: é o que conta um pedido de evento no Web Analytics. A /confirmado já contava as inscrições confirmadas.
- Na home, «falar sobre um evento» abre a /catering em vez do programa de email.
- /devfest redireciona para o início com utm_source=devfest: quem ainda ler o QR entra na lista marcado como devfest. O DevFest 2026 fica como referência na /catering.
- Pesquisa e IA: o endereço é /catering (é assim que o serviço se procura: «catering faro», «empresas catering faro»; «coffee break faro» quase não tem procura sozinho) e /eventos redireciona para lá. Título e descrição com «catering de coffee breaks em Faro», dados estruturados (padaria e serviço, só com a cidade) e /llms.txt com o resumo da marca para assistentes de IA. O robots.txt já deixava entrar todos os robôs de pesquisa e de IA; não mudou.
- /favicon.ico, HSTS de 30 dias.
- O Worker usa a chave do Brevo uma vez por semana para ela não caducar por falta de uso; /api/estado mostra a data do último uso e os pedidos de eventos por reenviar.
- Privacidade atualizada (origem da visita, formulário de eventos, quando carrega a verificação anti-robô).
- Fora do código, a 11/12/2026: Search Console criado na conta da Wake n Bake (domínio validado por DNS), sitemap enviado e indexação da home pedida.
