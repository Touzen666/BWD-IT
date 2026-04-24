import Image from "next/image";
import Link from "next/link";
import { SITE_LOGO_PATH, SITE_NAME } from "~/lib/seo";
import { getUiMessages } from "~/messages/ui";
import type { AppLocale } from "~/i18n/config";
import { withLocale } from "~/lib/locale-path";

type Props = {
  /** `header` — pasek nawigacji; `footer` — kolumna marki na ciemnym tle */
  context: "header" | "footer";
  locale: AppLocale;
};

export function SiteLogoLink({ context, locale }: Props) {
  const box =
    context === "header"
      ? "relative h-12 w-[min(100%,260px)] sm:h-14 sm:w-[min(100%,300px)] md:h-[3.75rem] md:w-[min(100%,340px)]"
      : "relative h-14 w-[min(100%,280px)] sm:h-16 sm:w-[min(100%,320px)] md:h-[4.25rem] md:w-[min(100%,380px)]";

  const ariaHome = `${SITE_NAME}${getUiMessages(locale).logoHome}`;

  return (
    <Link href={withLocale(locale, "/")} className={`${box} inline-block shrink-0`} aria-label={ariaHome}>
      <Image
        src={SITE_LOGO_PATH}
        alt=""
        fill
        priority={context === "header"}
        className="object-contain object-left"
        sizes={
          context === "header"
            ? "(max-width: 640px) 260px, (max-width: 1024px) 300px, 340px"
            : "(max-width: 640px) 280px, (max-width: 1024px) 320px, 380px"
        }
      />
    </Link>
  );
}
