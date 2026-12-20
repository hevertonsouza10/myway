import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, legal } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Política de Privacidade | MyWay",
  description: "Como a MyWay Treinamentos coleta, usa e protege os seus dados pessoais.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage eyebrow="Privacidade" title="Política de Privacidade" updated={legal.updated}>
      <p>
        Esta política explica como a <strong>{legal.company}</strong> (&quot;MyWay&quot;, &quot;nós&quot;)
        coleta, usa, armazena e protege os dados pessoais de quem visita nosso site, se candidata aos
        nossos treinamentos, participa deles ou fala com a gente por canais como WhatsApp, Instagram,
        Facebook e e-mail. Tratamos dados pessoais de acordo com a Lei Geral de Proteção de Dados
        (Lei nº 13.709/2018 — LGPD).
      </p>

      <h2>1. Quem é o responsável pelos seus dados</h2>
      <p>
        {legal.company}, com sede em {legal.address}. Para qualquer assunto sobre privacidade, fale
        com o nosso encarregado de proteção de dados pelo e-mail{" "}
        <a href={`mailto:${legal.email}`}>{legal.email}</a>.
      </p>

      <h2>2. Quais dados coletamos</h2>
      <ul>
        <li>
          <strong>Dados que você nos informa:</strong> nome, telefone/WhatsApp, e-mail, cidade e
          demais informações preenchidas em formulários de candidatura, matrícula ou contato.
        </li>
        <li>
          <strong>Conversas de atendimento:</strong> mensagens, arquivos e informações de perfil
          (nome e número ou identificador público) trocados conosco pelo WhatsApp Business,
          Instagram, Facebook Messenger ou e-mail.
        </li>
        <li>
          <strong>Dados de participação:</strong> turmas, presença, agenda de encontros e
          histórico de relacionamento com a MyWay.
        </li>
        <li>
          <strong>Dados de navegação:</strong> informações técnicas como endereço IP, tipo de
          navegador e páginas acessadas, coletadas de forma automática para segurança e
          estatísticas de uso do site.
        </li>
      </ul>

      <h2>3. Para que usamos os seus dados</h2>
      <ul>
        <li>Responder mensagens e prestar atendimento.</li>
        <li>Analisar candidaturas, fazer matrículas e organizar turmas e encontros.</li>
        <li>Enviar confirmações, lembretes e informações sobre os treinamentos.</li>
        <li>Cumprir obrigações legais, fiscais e contratuais.</li>
        <li>Melhorar o site, nossos serviços e a segurança das nossas ferramentas.</li>
      </ul>
      <p>
        Usamos esses dados com base no seu consentimento, na execução de contrato ou de
        procedimentos preliminares a ele, no cumprimento de obrigação legal e no nosso legítimo
        interesse, sempre respeitando os seus direitos.
      </p>

      <h2>4. Integração com Meta (WhatsApp, Instagram e Facebook)</h2>
      <p>
        Nosso sistema interno de atendimento se conecta às plataformas da Meta para receber e
        responder mensagens enviadas à MyWay. Acessamos apenas as conversas com as nossas próprias
        contas e os dados de perfil que a plataforma disponibiliza nessas conversas. Não vendemos
        esses dados nem os usamos para publicidade de terceiros. O uso das plataformas da Meta também
        está sujeito às políticas de privacidade da própria Meta.
      </p>

      <h2>5. Com quem compartilhamos</h2>
      <p>
        Não vendemos dados pessoais. Compartilhamos apenas o necessário com fornecedores que nos
        ajudam a operar, como provedores de hospedagem e banco de dados, ferramentas de e-mail e
        agenda (Google Workspace) e plataformas de mensagens (Meta). Também podemos compartilhar
        dados quando exigido por lei ou por autoridade competente.
      </p>

      <h2>6. Por quanto tempo guardamos</h2>
      <p>
        Mantemos os dados pelo tempo necessário para as finalidades acima ou para cumprir obrigações
        legais. Depois disso, eles são excluídos ou anonimizados.
      </p>

      <h2>7. Como protegemos</h2>
      <p>
        Adotamos medidas técnicas e administrativas para proteger os dados, como acesso restrito à
        equipe autorizada, conexões criptografadas e controle de permissões nos nossos sistemas.
      </p>

      <h2>8. Seus direitos</h2>
      <p>
        Você pode, a qualquer momento, pedir confirmação de que tratamos seus dados, acesso, correção,
        anonimização, portabilidade ou exclusão, além de revogar o seu consentimento. Para pedir a
        exclusão, veja a página{" "}
        <Link href="/exclusao-de-dados">Exclusão de dados</Link>. Para os demais pedidos, escreva
        para <a href={`mailto:${legal.email}`}>{legal.email}</a>.
      </p>

      <h2>9. Cookies</h2>
      <p>
        O site pode usar cookies essenciais ao seu funcionamento e cookies de medição de audiência.
        Você pode bloqueá-los nas configurações do seu navegador.
      </p>

      <h2>10. Alterações</h2>
      <p>
        Esta política pode ser atualizada. A versão vigente estará sempre nesta página, com a data
        da última atualização. Veja também os nossos <Link href="/termos">Termos de Uso</Link>.
      </p>
    </LegalPage>
  );
}
