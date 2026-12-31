/** Shipment lifecycle — see docs/PRODUCT-REQUIREMENTS.md §4. */
export type ShipmentStatus =
  | 'Draft'
  | 'Planned'
  | 'Picked up'
  | 'In transit'
  | 'Out for delivery'
  | 'Delivered'
  | 'Delayed'
  | 'Exception'
  | 'Cancelled';

export type Shipment = {
  id: string;
  /** Unique, human-readable reference within the tenant (what customers type to track). */
  reference: string;
  tenantId: string;
  customerId: string;
  customerName: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  cargoDescription: string;
  weightKg: number;
  /** ISO 8601 */
  plannedPickup: string;
  /** ISO 8601 — shown to customers as the estimated delivery. */
  plannedDelivery: string;
  driverId?: string;
  vehicleId?: string;
};

export type TrackingEvent = {
  id: string;
  shipmentId: string;
  status: ShipmentStatus;
  /** ISO 8601 */
  occurredAt: string;
  location: string;
  notes?: string;
};
