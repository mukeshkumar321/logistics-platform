# @product/contracts

Shared data shapes (`Shipment`, `TrackingEvent`, …) used by the frontend datasources **and** the mock server's data.
The real backend must return the same shapes — this package is the agreement between them. Types only, no runtime code.
Statuses follow `docs/PRODUCT-REQUIREMENTS.md` (shipment lifecycle).
