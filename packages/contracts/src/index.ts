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
  reference: string;
  tenantId: string;
  customerId: string;
  customerName: string;
  origin: string;
  destination: string;
  status: ShipmentStatus;
  cargoDescription: string;
  weightKg: number;
  plannedPickup: string;
  plannedDelivery: string;
  driverId?: string;
  vehicleId?: string;
};

export type TrackingEvent = {
  id: string;
  shipmentId: string;
  status: ShipmentStatus;
  occurredAt: string;
  location: string;
  notes?: string;
};
