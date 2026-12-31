import Head from 'next/head';
import { Text } from '@product/shared-components';
import { interpolate } from '@product/utils';
import { useTranslations } from './overrides';
import bundledTranslations from './portal.translations.json';

/** Translation namespace of the portal runtime itself; override these in config-product as `Core.Portal.json`. */
export const PORTAL_TRANSLATIONS_ID = 'Core.Portal';

type DocumentTitleProps = {
  /** The matched route, or undefined when the URL matches none. */
  route?: { id: string; name?: string; titleOverride?: string };
  siteTitle?: string;
};

/**
 * Browser tab title: "<page> · <site>". The page name is, in order: a \`route.<routeId>\` translation, the route's
 * \`props.title\` from config, the route's \`name\`.
 */
export function DocumentTitle({ route, siteTitle }: DocumentTitleProps) {
  const t = useTranslations(PORTAL_TRANSLATIONS_ID, bundledTranslations);
  const page = route ? (t[`route.${route.id}`] ?? route.titleOverride ?? route.name) : t.notFoundTitle;
  return (
    <Head>
      <title>{[page, siteTitle].filter(Boolean).join(' · ')}</title>
    </Head>
  );
}

/** Shown when the URL matches no route. */
export function NotFoundMessage() {
  const t = useTranslations(PORTAL_TRANSLATIONS_ID, bundledTranslations);
  return <Text>{t.notFound}</Text>;
}

/** Shown in place of a layout element whose component id is not registered. */
export function UnknownComponentMessage({ type }: { type: string }) {
  const t = useTranslations(PORTAL_TRANSLATIONS_ID, bundledTranslations);
  return <Text error>{interpolate(t.unknownComponent, { type })}</Text>;
}
