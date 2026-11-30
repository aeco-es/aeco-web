// Enlace interno que mantiene el idioma de la página (/en/... en inglés)
import NextLink from "next/link";
import { useI18n } from "@/lib/i18n";
export default function Link({ href, ...p }) {
  const { r } = useI18n();
  return <NextLink href={r(href)} {...p} />;
}
