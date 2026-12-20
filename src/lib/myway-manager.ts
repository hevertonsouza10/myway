// Envia leads do site para o Funil do MW Manager (canal Site, etapa "Novos contatos").
// O token (MYWAY_SITE_TOKEN) fica só no servidor; nunca use prefixo NEXT_PUBLIC_.
// Passo a passo e códigos de resposta: docs/conectarsiteform.md
// O import abaixo faz o build falhar se alguém importar este arquivo num componente do navegador.
import "server-only";

export type ManagerLead = {
  name: string;
  phone?: string;
  email?: string;
  city?: string;
  company?: string;
  message?: string;
  page?: string;
};

export type ManagerResult = { ok: boolean; status: number; error?: string; message?: string };

export function managerConfigured() {
  return Boolean(process.env.MYWAY_LEAD_URL && process.env.MYWAY_SITE_TOKEN);
}

export async function sendLeadToManager(lead: ManagerLead, visitorIp: string): Promise<ManagerResult> {
  const response = await fetch(process.env.MYWAY_LEAD_URL!, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-site-key": process.env.MYWAY_SITE_TOKEN!,
      // Usado no limite de envios por visitante; sem ele, todos contariam como o IP do servidor.
      "x-visitor-ip": visitorIp,
    },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(15_000),
    cache: "no-store",
  });
  const body = (await response.json().catch(() => ({}))) as { ok?: boolean; error?: string; message?: string };
  return { ok: response.ok && body.ok !== false, status: response.status, error: body.error, message: body.message };
}

// "(51) 99999-1234" -> "5551999991234"
export function normalizePhone(value: unknown) {
  let digits = String(value ?? "").replace(/\D/g, "").replace(/^0+/, "");
  if (digits.length === 10 || digits.length === 11) digits = `55${digits}`;
  return digits;
}
