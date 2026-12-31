import { useState } from 'react';
import { Button, Card, Section, Stack, StatusBadge, Text, TextField } from '@product/shared-components';
import type { StatusColor } from '@product/shared-components';
import bundledTranslations from './track-shipment.translations.json';
import { useConfiguration, useLocale, useTranslations } from '@product/portal-sdk';
import { TRACK_SHIPMENT_CONFIGURATION } from './track-shipment.configuration';
import { type PublicShipment, trackPublicShipment } from './track-shipment.datasource';

export function TrackShipment() {
  const { statusColors } = useConfiguration(TRACK_SHIPMENT_CONFIGURATION.id, TRACK_SHIPMENT_CONFIGURATION.value as { statusColors: Record<string, StatusColor> });
  const translations = useTranslations('LandingHome.TrackShipment.Component', bundledTranslations);
  const locale = useLocale();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState<PublicShipment | null>(null);
  const [error, setError] = useState<string>();

  const statusLabel = (status: string) => translations[`status.${status}`] ?? status;
  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, { dateStyle: 'medium', timeZone: 'UTC' }).format(new Date(iso));
  const latestUpdate = ({ latest }: PublicShipment) =>
    latest ? `${statusLabel(latest.status)} — ${latest.location}${latest.notes ? ` (${latest.notes})` : ''}` : translations.noUpdates;

  const search = async () => {
    if (!query.trim()) return;
    try {
      const found = await trackPublicShipment(query);
      setResult(found);
      setError(found ? undefined : translations.notFound);
    } catch {
      setResult(null);
      setError(translations.unavailable);
    }
  };

  return (
    <Section id="track" width="narrow">
      <Stack gap={3}>
        <Stack align="center" gap={1}>
          <Text variant="heading" align="center">{translations.title}</Text>
          <Text variant="lead" muted align="center">{translations.subtitle}</Text>
        </Stack>
        <Stack direction="row" gap={2} align="start">
          <TextField
            fullWidth
            label={translations.label}
            placeholder={translations.placeholder}
            value={query}
            onChange={setQuery}
            onEnter={search}
            error={error}
          />
          <Button size="large" onClick={search} disabled={!query.trim()}>{translations.button}</Button>
        </Stack>
        {result && (
          <Card title={result.reference} action={<StatusBadge label={statusLabel(result.status)} color={statusColors[result.status]} />}>
            <Stack gap={1.5}>
              <Text><b>{translations.route}</b> {result.origin} → {result.destination}</Text>
              <Text><b>{translations.eta}</b> {formatDate(result.plannedDelivery)}</Text>
              <Text muted>{translations.update} {latestUpdate(result)}</Text>
            </Stack>
          </Card>
        )}
      </Stack>
    </Section>
  );
}
