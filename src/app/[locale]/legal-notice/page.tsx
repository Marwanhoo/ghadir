import type { Metadata } from "next";
import { LegalPage } from "@/components/sections/Legal";
import { routes } from "@/content/site";
import { getI18n } from "@/lib/dictionaries";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, t } = await getI18n();
  const doc = t.legal.notice;
  return pageMetadata({ locale, path: routes.notice, title: doc.meta.title, description: doc.meta.description, siteName: t.meta.name });
}

export default async function LegalNoticePage() {
  const { locale, t } = await getI18n();
  return <LegalPage locale={locale} t={t} doc={t.legal.notice} path={routes.notice} />;
}
