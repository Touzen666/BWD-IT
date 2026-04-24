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
      ? "relative inline-block h-[5.1rem] w-[13.2rem] shrink-0 overflow-hidden sm:h-24 sm:w-[15.6rem] md:h-[6.3rem] md:w-72 lg:h-[6.9rem] lg:w-[18.6rem]"
      : "relative inline-block h-14 w-[min(100%,280px)] overflow-hidden sm:h-16 sm:w-[min(100%,320px)] md:h-[4.25rem] md:w-[min(100%,380px)]";

  const ariaHome = `${SITE_NAME}${getUiMessages(locale).logoHome}`;

  return (
    <Link href={withLocale(locale, "/")} className={box} aria-label={ariaHome}>
      {/* eslint-disable-next-line @next/next/no-img-element -- next/image+fill rozjechał hydratację (wrapper span); logo z public/ */}
      <img
        src={SITE_LOGO_PATH}
        alt=""
        className="block h-full w-full object-contain object-left"
        loading={context === "header" ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={context === "header" ? "high" : undefined}
      />
    </Link>
  );
}
