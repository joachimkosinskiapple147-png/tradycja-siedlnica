import Link, { type LinkProps } from 'next/link';
import type { AnchorHTMLAttributes } from 'react';
import { getLang } from '@/lib/i18n';
import { withLang } from '@/lib/lang';

type Props = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> &
  LinkProps & { href: string };

/** Link wewnętrzny z prefiksem języka (EN/DE). Panel admina zostaje bez prefiksu. */
export function LangLink({ href, ...rest }: Props) {
  return <Link href={withLang(getLang(), href)} {...rest} />;
}
