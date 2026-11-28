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

## v0.1.2 · por publicar
Depois do DevFest: no sábado, uma inscrição a partir da /devfest ficou presa na verificação anti-robô (a Cloudflare pediu a caixa «confirme que é humano», o formulário esperou 10 segundos e deu erro sem dizer o que fazer).
- O Turnstile carrega quando o formulário aparece no ecrã, não só quando se toca num campo.
- Se a Cloudflare pedir a caixa, o formulário não envia: avisa «falta provares que és humano», marca a caixa e, depois do clique, a inscrição segue sozinha.
- Mensagem de erro anti-robô mais clara.
- «Estás dentro»: o email pode estar nas promoções ou no spam e vem de ola@wakenbake.pt.
