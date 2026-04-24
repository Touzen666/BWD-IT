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
      ? "relative inline-block h-[4.25rem] w-44 shrink-0 sm:h-20 sm:w-52 md:h-[5.25rem] md:w-60 lg:h-[5.75rem] lg:w-[15.5rem]"
      : "relative h-14 w-[min(100%,280px)] sm:h-16 sm:w-[min(100%,320px)] md:h-[4.25rem] md:w-[min(100%,380px)]";

  const ariaHome = `${SITE_NAME}${getUiMessages(locale).logoHome}`;

  return (
    <Link href={withLocale(locale, "/")} className={`${box}`} aria-label={ariaHome}>
      <Image
        src={SITE_LOGO_PATH}
        alt=""
        fill
        priority={context === "header"}
        className="object-contain object-left"
        sizes={context === "header" ? "(max-width: 768px) 176px, 248px" : "(max-width: 640px) 280px, (max-width: 1024px) 320px, 380px"}
      />
    </Link>
  );
}
