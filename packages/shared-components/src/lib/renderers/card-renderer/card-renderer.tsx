import { AutoGrid, Card, Text } from '../../base';
import { formatField, labelFor } from '../common';
import type { CardConfiguration, Translations } from '../common';

export type CardRendererProps = {
  configuration: CardConfiguration;
  data: Record<string, unknown>;
  translations?: Translations;
};

export function CardRenderer({
  configuration,
  data,
  translations,
}: CardRendererProps) {
  return (
    <Card title={configuration.title}>
      <AutoGrid>
        {configuration.fields.map((f) => (
          <div key={f.field}>
            <Text variant="caption" muted>
              {labelFor(f, translations)}
            </Text>
            <Text>{formatField(f, data)}</Text>
          </div>
        ))}
      </AutoGrid>
    </Card>
  );
}
