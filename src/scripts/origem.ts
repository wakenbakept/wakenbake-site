// De onde a pessoa chegou: UTM do endereço e site anterior. Lê-se no momento do envio,
// não se guarda nada no navegador (sem cookies nem localStorage).
export function origemDaVisita(): { fonte: string; meio: string; campanha: string; ref: string } {
  const q = new URLSearchParams(location.search);
  let ref = '';
  try {
    const anterior = document.referrer ? new URL(document.referrer).hostname : '';
    if (anterior && anterior !== location.hostname) ref = anterior;
  } catch {}
  return {
    fonte: q.get('utm_source') || '',
    meio: q.get('utm_medium') || '',
    campanha: q.get('utm_campaign') || '',
    ref,
  };
}
