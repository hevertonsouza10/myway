# Conectar o formulário do site ao Funil do MW Manager

Passo a passo para colocar em produção o formulário de contato do site da MyWay. Cada envio vira um lead no
Funil do Manager: canal **Site**, unidade **matriz**, etapa **Novos contatos**, com a mensagem da pessoa na ficha.

Referência completa (todos os campos, respostas e regras): [site-formulario-funil.md](site-formulario-funil.md).

---

## 1. Pegar o token no Manager

1. Entre no MW Manager com um usuário da **direção**.
2. Abra **Site › Formulário e token**.
3. Em **Responsável pelos leads**, confira quem recebe os contatos do site.
4. Em **Domínios permitidos**, confira os endereços do site. Já vêm preenchidos:
   ```
   https://mywaytreinamentos.com.br
   https://www.mywaytreinamentos.com.br
   ```
   Se o site estiver em outro endereço (por exemplo, um domínio de teste da hospedagem), inclua esse endereço
   e clique em **Salvar domínios**.
5. Clique em **Gerar token**, dê um nome (ex.: `Site produção`) e **copie o token na hora**.
   - Ele começa com `mws_` e tem 47 caracteres.
   - **Aparece uma única vez.** Se fechar a janela sem copiar, revogue esse token e gere outro.
6. Cole o token direto na variável de ambiente do site (passo 2). Não mande por e-mail, WhatsApp ou repositório.

> Se o token vazar ou alguém sair da equipe: **Revogar** no Manager (para na hora), gerar outro e trocar no site.

---

## 2. Variáveis de ambiente do site

Coloque no `.env` do servidor do site, ou no painel de variáveis da hospedagem (Vercel, Hostinger etc.):

```env
# Formulário de contato → Funil do MW Manager
MYWAY_LEAD_URL=https://dsdaprkgbighbsedbomg.supabase.co/functions/v1/site-lead
MYWAY_SITE_TOKEN=mws_cole_aqui_o_token_gerado_no_manager
```

| Variável | Valor | Segredo? |
|---|---|---|
| `MYWAY_LEAD_URL` | sempre o endereço acima | não |
| `MYWAY_SITE_TOKEN` | o token gerado no Manager (`mws_...`) | **sim** |

Cuidados:
- **Não** use prefixos que publicam a variável no navegador (`NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`, `REACT_APP_`).
  Com eles, o token aparece no código da página.
- O `.env` não vai para o Git: confira se ele está no `.gitignore`.
- Depois de mudar variáveis na hospedagem, faça um novo deploy para elas valerem.

---

## 3. Ligar o formulário (pelo servidor do site)

O formulário da página envia para uma rota do **próprio site** (`/api/contato`). Essa rota acrescenta o token
e repassa ao Funil. O token nunca chega ao navegador.

```
Navegador ──► /api/contato (servidor do site, tem o token) ──► MYWAY_LEAD_URL (Funil do Manager)
```

A rota precisa mandar:
- o cabeçalho `x-site-key` com o token;
- o cabeçalho `x-visitor-ip` com o endereço IP do visitante. Ele é usado no limite de 5 envios por hora por
  pessoa; sem ele, todos os contatos contariam como um só endereço (o do servidor) e o site travaria no 6º envio.

Escolha o exemplo da tecnologia do site.

### Next.js (App Router) — `app/api/contato/route.ts`

```ts
export async function POST(request: Request) {
  const data = await request.json().catch(() => ({}))
  const visitorIp = (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim()

  const response = await fetch(process.env.MYWAY_LEAD_URL!, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-site-key': process.env.MYWAY_SITE_TOKEN!,
      'x-visitor-ip': visitorIp,
    },
    body: JSON.stringify({
      name: data.name,
      phone: data.phone,
      email: data.email,
      city: data.city,
      company: data.company,
      message: data.message,
      page: data.page,
      website: data.website, // campo-isca contra robôs
    }),
  })
  return Response.json(await response.json(), { status: response.status })
}
```

### Node.js com Express

```js
app.post('/api/contato', express.json(), async (req, res) => {
  const visitorIp = (req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').toString().split(',')[0].trim()
  const { name, phone, email, city, company, message, page, website } = req.body || {}

  const response = await fetch(process.env.MYWAY_LEAD_URL, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-site-key': process.env.MYWAY_SITE_TOKEN,
      'x-visitor-ip': visitorIp,
    },
    body: JSON.stringify({ name, phone, email, city, company, message, page, website }),
  })
  res.status(response.status).json(await response.json())
})
```

### PHP — `api/contato.php`

```php
<?php
// Lê o token do ambiente (ou de um arquivo de configuração fora da pasta pública).
$url   = getenv('MYWAY_LEAD_URL');
$token = getenv('MYWAY_SITE_TOKEN');

$data = json_decode(file_get_contents('php://input'), true) ?: $_POST;
$campos = ['name', 'phone', 'email', 'city', 'company', 'message', 'page', 'website'];
$envio = array_intersect_key($data, array_flip($campos));

$visitorIp = trim(explode(',', $_SERVER['HTTP_X_FORWARDED_FOR'] ?? $_SERVER['REMOTE_ADDR'] ?? '')[0]);

$ch = curl_init($url);
curl_setopt_array($ch, [
  CURLOPT_POST => true,
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_HTTPHEADER => [
    'content-type: application/json',
    'x-site-key: ' . $token,
    'x-visitor-ip: ' . $visitorIp,
  ],
  CURLOPT_POSTFIELDS => json_encode($envio),
  CURLOPT_TIMEOUT => 15,
]);
$resposta = curl_exec($ch);
$status = curl_getinfo($ch, CURLINFO_HTTP_CODE) ?: 500;
curl_close($ch);

http_response_code($status);
header('content-type: application/json');
echo $resposta ?: '{"ok":false,"message":"Não foi possível enviar agora. Tente de novo."}';
```

### O formulário na página (igual para qualquer servidor)

```html
<form id="contato">
  <input name="name" placeholder="Nome" required maxlength="120">
  <input name="phone" placeholder="WhatsApp com DDD" type="tel">
  <input name="email" placeholder="E-mail" type="email">
  <input name="city" placeholder="Cidade">
  <textarea name="message" placeholder="Mensagem" maxlength="1000"></textarea>
  <!-- contra robôs: escondido das pessoas, não remover -->
  <input name="website" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
  <button>Enviar</button>
  <p id="contato-status" role="status"></p>
</form>

<script>
  const form = document.getElementById('contato')
  const status = document.getElementById('contato-status')
  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(form))
    data.page = location.href
    status.textContent = 'Enviando…'
    try {
      const response = await fetch('/api/contato', {   // rota do próprio site, sem token
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(data),
      })
      const result = await response.json()
      if (result.ok) {
        form.reset()
        status.textContent = 'Recebemos seu contato! Em breve a equipe MyWay fala com você.'
      } else {
        status.textContent = result.message || 'Não foi possível enviar. Tente de novo.'
      }
    } catch {
      status.textContent = 'Sem conexão. Tente de novo ou fale pelo WhatsApp.'
    }
  })
</script>
```

Campos: `name` é obrigatório, e é preciso `phone` **ou** `email`. Os demais são opcionais. O WhatsApp pode
vir com máscara, ex.: `(51) 99999-9999`.

---

## 4. Testar em produção

1. Envie o formulário do site com um nome de teste, ex.: `Teste do site`.
2. A tela deve mostrar "Recebemos seu contato!".
3. No Manager, abra **Funil › Site**: o lead aparece em **Novos contatos**, com a mensagem.
4. Em **Site › Formulário e token**, o token mostra o **último uso**.
5. Apague o lead de teste.

Se der erro, a resposta diz o motivo:

| Resposta | O que fazer |
|---|---|
| `401 invalid_key` | Token errado, incompleto ou revogado. Confira `MYWAY_SITE_TOKEN` e faça novo deploy. |
| `403 origin_not_allowed` | O formulário está enviando direto do navegador, de um domínio fora da lista. Use a rota do servidor ou inclua o domínio no Manager. |
| `422` | Falta nome, ou WhatsApp/e-mail inválido. A mensagem já vem pronta para mostrar. |
| `429` | Mais de 5 envios por hora do mesmo visitante. Confira se a rota manda `x-visitor-ip`. |
| `500` | Falha temporária. Tente de novo; se continuar, avise a equipe do Manager. |

---

## Checklist

- [ ] Token gerado no Manager e copiado
- [ ] Responsável pelos leads conferido
- [ ] Domínios do site conferidos
- [ ] `MYWAY_LEAD_URL` e `MYWAY_SITE_TOKEN` na hospedagem (sem prefixo público)
- [ ] Rota `/api/contato` no servidor, mandando `x-site-key` e `x-visitor-ip`
- [ ] Campo-isca `website` no formulário
- [ ] Novo deploy do site
- [ ] Envio de teste aparecendo no Funil › Site, e depois apagado
