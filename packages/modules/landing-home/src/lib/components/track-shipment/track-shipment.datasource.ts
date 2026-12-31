import { createHttpClient } from '@product/http';
import type { Shipment, TrackingEvent } from '@product/contracts';

export type PublicShipment = {
  reference: string;
  status: string;
  origin: string;
  destination: string;
  /** ISO date; formatted by the component for the active locale. */
  plannedDelivery: string;
  latest?: { status: string; location: string; notes?: string };
};

const http = createHttpClient({ baseUrl: process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:5050' });

/**
 * Public (no-login) tracking lookup. Returns null when the number is unknown; throws when the API is unreachable.
 * TODO: the real backend should expose a dedicated public endpoint that returns only these fields.
 */
export const trackPublicShipment = async (trackingNumber: string): Promise<PublicShipment | null> => {
  const reference = encodeURIComponent(trackingNumber.trim().toUpperCase());
  const [shipment] = await http.get<Shipment[]>(`/shipments?reference=${reference}`);
  if (!shipment) return null;

  const [latest] = await http.get<TrackingEvent[]>(
    `/trackingEvents?shipmentId=${shipment.id}&_sort=occurredAt&_order=desc&_limit=1`,
  );

  return {
    reference: shipment.reference,
    status: shipment.status,
    origin: shipment.origin,
    destination: shipment.destination,
    plannedDelivery: shipment.plannedDelivery,
    latest: latest && { status: latest.status, location: latest.location, notes: latest.notes },
  };
};
