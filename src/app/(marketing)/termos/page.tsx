import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, legal } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Termos de Uso | MyWay",
  description: "Condições de uso do site e dos canais de atendimento da MyWay Treinamentos.",
  alternates: { canonical: "/termos" },
};

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Termos" title="Termos de Uso" updated={legal.updated}>
      <p>
        Estes termos regem o uso do site <strong>mywaytreinamentos.com.br</strong> e dos canais de
        atendimento da <strong>{legal.company}</strong>, como WhatsApp, Instagram, Facebook e e-mail.
        Ao usar o site ou falar com a gente por esses canais, você concorda com estes termos.
      </p>

      <h2>1. Sobre a MyWay</h2>
      <p>
        A MyWay oferece treinamentos presenciais de desenvolvimento pessoal e liderança. Sede:{" "}
        {legal.address}.
      </p>

      <h2>2. Uso do site e dos canais</h2>
      <ul>
        <li>Use o site e os canais apenas para fins lícitos e de boa-fé.</li>
        <li>Informe dados verdadeiros e atualizados ao se candidatar ou entrar em contato.</li>
        <li>
          Não envie conteúdo ofensivo, ilegal, spam ou que viole direitos de terceiros, nem tente
          prejudicar o funcionamento do site ou dos nossos sistemas.
        </li>
      </ul>

      <h2>3. Candidaturas e inscrições</h2>
      <p>
        Enviar uma candidatura não garante vaga. Datas, valores, condições de pagamento e regras de
        participação de cada treinamento são informados no momento da inscrição e podem constar em
        contrato próprio.
      </p>

      <h2>4. Atendimento por mensagens</h2>
      <p>
        Ao nos enviar mensagens pelo WhatsApp, Instagram ou Facebook, você autoriza que a equipe da
        MyWay responda pelo mesmo canal, inclusive com informações sobre treinamentos, agenda e
        lembretes. Você pode pedir para não receber mais mensagens a qualquer momento.
      </p>

      <h2>5. Propriedade intelectual</h2>
      <p>
        Marcas, logotipos, textos, fotos, vídeos e materiais dos treinamentos pertencem à MyWay ou
        são usados com autorização. Não é permitido copiar, reproduzir ou distribuir esse conteúdo
        sem autorização por escrito.
      </p>

      <h2>6. Privacidade</h2>
      <p>
        O tratamento dos seus dados pessoais segue a nossa{" "}
        <Link href="/privacidade">Política de Privacidade</Link>.
      </p>

      <h2>7. Responsabilidade</h2>
      <p>
        Trabalhamos para manter o site disponível e com informações corretas, mas ele pode passar por
        interrupções ou conter imprecisões. Links para sites de terceiros são oferecidos por
        conveniência, e não respondemos pelo conteúdo deles.
      </p>

      <h2>8. Alterações e lei aplicável</h2>
      <p>
        Estes termos podem ser atualizados a qualquer momento, e a versão vigente estará nesta
        página. Eles são regidos pelas leis brasileiras, e fica eleito o foro da comarca de
        Montenegro/RS.
      </p>

      <h2>9. Contato</h2>
      <p>
        <a href={`mailto:${legal.email}`}>{legal.email}</a> · WhatsApp{" "}
        <a href={legal.whatsappUrl} target="_blank" rel="noreferrer">{legal.phone}</a>
      </p>
    </LegalPage>
  );
}
