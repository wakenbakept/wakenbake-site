// Configuração pública do site. Nada aqui é segredo: tudo isto aparece no próprio site.
export const SITE = {
  base: 'https://wakenbake.pt',
  nome: 'Wake n Bake',
  email: 'ola@wakenbake.pt',
  // Responsável pelo tratamento de dados, como aparece na página de privacidade (RGPD, art. 13.º). Decisão do António.
  responsavel: 'Vasco Vairinhos, que faz a Wake n Bake',
  instagram: 'wakenbakept',
  // Chave pública do widget Turnstile «Lista de espera wakenbake.pt». O segredo fica só nos Secrets do Worker.
  turnstile: '0x4AAAAAAGVOJ_UZpwCLGUgn',
  // Estatística sem cookies: Cloudflare Web Analytics em modo automático (ativado a 27/11/2026).
  // A Cloudflare põe o script nas páginas servidas em wakenbake.pt; o staging não conta. Sem token no repositório.
  estatistica: true,
  // Só para o modo manual do Web Analytics (token público). Vazio enquanto o modo for automático,
  // para não contar as visitas a dobrar.
  analytics: '',
  lote: '068',
  // Página oficial do DevFest 2026 (GDG Faro). Ligada na referência da página de eventos.
  devfest: 'https://gdg.community.dev/events/details/google-gdg-faro-presents-devfest-2026-build-secure-amp-scale-in-the-agentic-era/',
};

// Dados estruturados da marca (schema.org). Só a cidade: a morada não é pública.
export const ESQUEMA = {
  '@context': 'https://schema.org',
  '@type': 'Bakery',
  name: SITE.nome,
  url: `${SITE.base}/`,
  logo: `${SITE.base}/icon-512.png`,
  image: `${SITE.base}/img/og.png`,
  description: 'Micropadaria de pão de massa-mãe em Faro. Fornadas ao fim de semana, por encomenda, e pão para eventos.',
  email: SITE.email,
  address: { '@type': 'PostalAddress', addressLocality: 'Faro', addressCountry: 'PT' },
  areaServed: { '@type': 'City', name: 'Faro' },
  sameAs: [`https://www.instagram.com/${SITE.instagram}/`],
};

// Link do Instagram que abre a app no telemóvel quando ela existe e, sem app, abre o browser.
export const INSTAGRAM_WEB = `https://www.instagram.com/${SITE.instagram}/`;
export const INSTAGRAM_ANDROID = `intent://instagram.com/_u/${SITE.instagram}/#Intent;package=com.instagram.android;scheme=https;S.browser_fallback_url=${encodeURIComponent(`https://www.instagram.com/${SITE.instagram}/`)};end`;
