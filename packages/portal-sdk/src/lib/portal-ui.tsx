import Head from 'next/head';
import { Text } from '@product/shared-components';
import { interpolate } from '@product/utils';
import { useContext, useMemo } from 'react';
import { OverridesContext } from './overrides';
import bundledTranslations from './portal.translations.json';

export const PORTAL_TRANSLATIONS_ID = 'Core.Portal';
/** Layout key rendered for an unknown URL; without it a plain text message is shown. */
export const NOT_FOUND_LAYOUT_KEY = 'Core.NotFoundLayout.Configuration';

const usePortalMessages = (): Record<string, string> => {
  const { translations } = useContext(OverridesContext);
  const override =
    translations?.[`${PORTAL_TRANSLATIONS_ID}.Translations`] ??
    translations?.[PORTAL_TRANSLATIONS_ID];
  return useMemo(() => ({ ...bundledTranslations, ...override }), [override]);
};

type DocumentTitleProps = {
  route?: { id: string; name?: string; titleOverride?: string };
  siteTitle?: string;
};

export function DocumentTitle({ route, siteTitle }: DocumentTitleProps) {
  const t = usePortalMessages();
  const page = route
    ? (t[`route.${route.id}`] ?? route.titleOverride ?? route.name)
    : t.notFoundTitle;
  return (
    <Head>
      <title>{[page, siteTitle].filter(Boolean).join(' · ')}</title>
    </Head>
  );
}

export function NotFoundMessage() {
  const t = usePortalMessages();
  return <Text>{t.notFound}</Text>;
}

export function UnknownComponentMessage({ type }: { type: string }) {
  const t = usePortalMessages();
  return <Text error>{interpolate(t.unknownComponent, { type })}</Text>;
}
