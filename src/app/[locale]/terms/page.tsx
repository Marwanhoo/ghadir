import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/Legal";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const doc = t.legal.terms;
  return pageMetadata({ locale, path: routes.terms, title: doc.meta.title, description: doc.meta.description, siteName: t.meta.name });
}

export default async function TermsPage() {
  const { locale, t } = await getI18n();
  return <LegalPage locale={locale} t={t} doc={t.legal.terms} path={routes.terms} />;
}
