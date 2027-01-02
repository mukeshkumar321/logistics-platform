import { useState } from 'react';
import { logger } from '@product/logger';
import {
  Button,
  Card,
  Section,
  Container,
  StatusBadge,
  Text,
  TextField,
} from '@product/shared-components';
import {
  useConfiguration,
  useLocale,
  useMutation,
  useTranslations,
  type ComponentProps,
} from '@product/portal-sdk';
import type { PublicShipment } from './track-shipment.datasource';
import type { TrackShipmentConfiguration } from './track-shipment.types';

export function TrackShipment({ id }: ComponentProps) {
  const { configuration } = useConfiguration<TrackShipmentConfiguration>(id);
  const { statusColors } = configuration;
  const translations = useTranslations(id);
  const locale = useLocale();
  const [query, setQuery] = useState('');
  const { trigger, reset } = useMutation<PublicShipment | null, string>(id);
  const [result, setResult] = useState<PublicShipment | null>(null);
  const [error, setError] = useState<string>();

  const statusLabel = (status: string) =>
    translations[`status.${status}`] ?? status;
  const formatDate = (iso: string) =>
    new Intl.DateTimeFormat(locale, {
      dateStyle: 'medium',
      timeZone: 'UTC',
    }).format(new Date(iso));
  const latestUpdate = ({ latest }: PublicShipment) =>
    latest
      ? `${statusLabel(latest.status)} — ${latest.location}${latest.notes ? ` (${latest.notes})` : ''}`
      : translations.noUpdates;

  const search = async () => {
    if (!query.trim()) return;
    try {
      const found = await trigger(query);
      setResult(found);
      setError(found ? undefined : translations.notFound);
    } catch (e) {
      logger.error('Shipment lookup failed', e);
      reset();
      setResult(null);
      setError(translations.unavailable);
    }
  };

  return (
    <Section id="track" width="narrow">
      <Container gap={3}>
        <Container align="center" gap={1}>
          <Text variant="heading" align="center">
            {translations.title}
          </Text>
          <Text variant="lead" muted align="center">
            {translations.subtitle}
          </Text>
        </Container>
        <Container direction="row" stackBelow="md" gap={2} align="start">
          <TextField
            fullWidth
            label={translations.label}
            placeholder={translations.placeholder}
            value={query}
            onChange={setQuery}
            onEnter={search}
            error={error}
          />
          <Button size="large" onClick={search} disabled={!query.trim()}>
            {translations.button}
          </Button>
        </Container>
        {result && (
          <Card
            title={result.reference}
            action={
              <StatusBadge
                label={statusLabel(result.status)}
                color={statusColors[result.status]}
              />
            }
          >
            <Container gap={1.5}>
              <Text>
                <b>{translations.route}</b> {result.origin} →{' '}
                {result.destination}
              </Text>
              <Text>
                <b>{translations.eta}</b> {formatDate(result.plannedDelivery)}
              </Text>
              <Text muted>
                {translations.update} {latestUpdate(result)}
              </Text>
            </Container>
          </Card>
        )}
      </Container>
    </Section>
  );
}
