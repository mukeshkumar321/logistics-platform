import { createHttpClient, HttpError } from '@product/http';

export type PublicShipment = {
  reference: string;
  status: string;
  origin: string;
  destination: string;
  plannedDelivery: string;
  latest?: { status: string; location: string; notes?: string };
};

const http = createHttpClient({
  baseUrl: process.env.NEXT_PUBLIC_BACKEND_URL ?? 'http://localhost:5050',
});

/**
 * Public lookup by tracking number. The backend returns only the fields a
 * visitor may see, so nothing else reaches the browser. Resolves to null when
 * the number is unknown.
 */
export const trackPublicShipment = async (
  trackingNumber: string,
): Promise<PublicShipment | null> => {
  const reference = encodeURIComponent(trackingNumber.trim().toUpperCase());
  try {
    return await http.get<PublicShipment>(`/public/shipments/${reference}`);
  } catch (error) {
    if (error instanceof HttpError && error.status === 404) return null;
    throw error;
  }
};
