import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, legal } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Exclusão de Dados | MyWay",
  description: "Como pedir a exclusão dos seus dados pessoais da MyWay Treinamentos.",
  alternates: { canonical: "/exclusao-de-dados" },
};

export default function DataDeletionPage() {
  const subject = encodeURIComponent("Solicitação de exclusão de dados");

  return (
    <LegalPage eyebrow="Seus dados" title="Exclusão de dados" updated={legal.updated}>
      <p>
        Você pode pedir, a qualquer momento, que a <strong>{legal.company}</strong> exclua os dados
        pessoais que temos sobre você, incluindo os recebidos por WhatsApp, Instagram, Facebook ou
        pelos formulários do site.
      </p>

      <h2>Como solicitar</h2>
      <ol>
        <li>
          Envie um e-mail para{" "}
          <a href={`mailto:${legal.email}?subject=${subject}`}>{legal.email}</a> com o assunto{" "}
          <strong>&quot;Solicitação de exclusão de dados&quot;</strong>, ou mande essa mesma
          mensagem pelo WhatsApp{" "}
          <a href={legal.whatsappUrl} target="_blank" rel="noreferrer">{legal.phone}</a>.
        </li>
        <li>
          Informe o seu nome completo e o telefone, e-mail ou perfil (Instagram ou Facebook) que
          você usou para falar com a gente, para que possamos localizar os seus dados.
        </li>
        <li>
          Podemos pedir uma confirmação simples de identidade antes de excluir, para proteger você
          de pedidos feitos por outra pessoa.
        </li>
      </ol>

      <h2>O que acontece depois</h2>
      <ul>
        <li>Confirmamos o recebimento do pedido.</li>
        <li>
          Excluímos ou anonimizamos os seus dados, incluindo o histórico de conversas, em até 15
          dias, e avisamos você quando concluirmos.
        </li>
        <li>
          Alguns dados podem ser mantidos pelo prazo exigido em lei, como registros fiscais ou
          contratuais. Nesse caso, explicamos quais e por quê.
        </li>
      </ul>

      <h2>Mensagens já enviadas</h2>
      <p>
        A exclusão vale para os nossos sistemas. Cópias das conversas que ficam no seu próprio
        WhatsApp, Instagram ou Facebook podem ser apagadas por você no aplicativo.
      </p>

      <p>
        Saiba mais na nossa <Link href="/privacidade">Política de Privacidade</Link>.
      </p>
    </LegalPage>
  );
}
