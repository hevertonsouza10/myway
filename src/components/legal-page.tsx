import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./legal-page.module.css";

// Layout de leitura para páginas institucionais e legais
// (Política de Privacidade, Termos de Uso, Exclusão de Dados).
export function LegalPage({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <main className={styles.page}>
      <article className={styles.inner}>
        <Link className={styles.back} href="/">
          ← Voltar para o site
        </Link>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.updated}>Última atualização: {updated}</p>
        <div className={styles.body}>{children}</div>
      </article>
    </main>
  );
}

export const legal = {
  company: "MyWay Treinamentos",
  email: "contato@mywaytreinamentos.com.br",
  phone: "(51) 99360-1857",
  whatsappUrl: "https://wa.me/5551993601857",
  address: "Rua Santos Dumont, 1610, Montenegro/RS, CEP 92510-285",
  updated: "7 de dezembro de 2026",
} as const;
