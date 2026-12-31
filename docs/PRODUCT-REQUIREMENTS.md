# Multi-tenant Logistics & Shipment Portal

## 1. Purpose

Provide logistics teams with a shared platform to plan, dispatch and monitor shipments, while customers can follow their own deliveries. Each tenant represents a logistics organization with its own users, customers, shipments and branding.

## 2. Users

| User                   | Responsibilities                                                  |
| ---------------------- | ----------------------------------------------------------------- |
| Platform administrator | Manage tenant subscriptions and onboarding status.                |
| Tenant administrator   | Manage tenant settings, staff and customer accounts.              |
| Dispatcher             | Create shipments, assign vehicles and drivers, update milestones. |
| Warehouse operator     | Record pickup, receipt and handover events.                       |
| Driver                 | View assignments and report delivery progress.                    |
| Customer               | View shipments belonging to their account and track progress.     |

## 3. MVP functional requirements

| ID     | Requirement                | Acceptance criteria                                                                                                                         |
| ------ | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| TEN-01 | Manage tenants             | Administrator can create a tenant, set its name and mark it active or inactive.                                                             |
| TEN-02 | Separate tenant workspaces | Users see only records belonging to their tenant. Customers see only shipments for their customer account.                                  |
| TEN-03 | Configure branding         | Tenant name and logo appear in its portal.                                                                                                  |
| USR-01 | Manage users and roles     | Tenant administrator can invite staff and customers and assign their business roles.                                                        |
| SHP-01 | Create shipments           | Dispatcher can save a shipment with a unique tenant reference, customer, origin, destination, pickup and delivery dates, and cargo details. |
| SHP-02 | Browse shipments           | Staff can search by reference and filter by status, customer and date. Results can be paginated.                                            |
| SHP-03 | View shipment details      | Detail view displays route, cargo, assigned resources, milestones and latest status.                                                        |
| DSP-01 | Assign resources           | Dispatcher can assign a driver and vehicle and change assignments before delivery.                                                          |
| EVT-01 | Record milestones          | Authorized staff can record a status, event time and optional notes. The timeline shows events in time order.                               |
| TRK-01 | Track deliveries           | Customer can search their shipments and view current status, estimated delivery and milestone history.                                      |
| POD-01 | Confirm delivery           | Staff can record delivery time and attach proof of delivery where available.                                                                |
| EXC-01 | Handle exceptions          | Staff can record a delay, failed delivery or cancellation with a reason and next action.                                                    |
| NTF-01 | Notify customers           | Customer can receive email updates for dispatch, delay and delivery when notifications are enabled.                                         |
| DSH-01 | Show operational summary   | Staff dashboard shows shipment counts by status and overdue deliveries.                                                                     |

## 4. Shipment lifecycle

Draft → Planned → Picked up → In transit → Out for delivery → Delivered.

Delayed and Exception are recorded with a reason and can return to an active stage. Cancelled is terminal. Define permitted transitions and whether a draft may be cancelled before implementation. Delivery confirmation records the actual delivery time. Preserve the milestone history when correcting an event.

## 5. Core workflows

1. Tenant administrator creates customer accounts and invites staff.
2. Dispatcher creates and plans a shipment, then assigns a driver and vehicle.
3. Warehouse staff or driver records pickup and transit milestones.
4. Customer opens tracking and sees the latest available progress.
5. Staff records delivery and proof of delivery. Delays follow the exception workflow.

## 6. Core records

- Tenant, user, customer account and role.
- Shipment, shipment items, origin and destination addresses.
- Vehicle, driver and shipment assignment.
- Tracking event, exception and proof of delivery.
- Notification preference and delivery history.

Each business record belongs to a tenant. Shipments also reference a customer account. Store timestamps with a consistent time zone and display them in the chosen local time zone.

## 7. Screens

**Operations portal:** dashboard, shipments list, create/edit shipment, shipment details and timeline, drivers, vehicles, customers, users and tenant settings.

**Customer portal:** shipment list, tracking details, delivery documents and account preferences.

## 8. Quality requirements

- Responsive layouts for desktop and mobile, keyboard navigation and clear form validation.
- Show loading, empty and failure states on lists and detail pages.
- Define response-time targets and expected shipment volume with stakeholders before load testing.
- Provide a business activity history for shipment changes and status updates.
- Validate dates, required fields and allowed status transitions consistently.

## 9. Delivery phases

1. **Foundation** — tenant and customer records, user roles, shared portal navigation.
2. **Shipment MVP** — shipment creation, list, detail, assignments and milestone updates.
3. **Customer tracking** — customer shipment list, timeline, delivery confirmation and notifications.
4. **Operations** — dashboard, exception handling, reporting and usability improvements.
5. **Later** — live map tracking, carrier integrations, billing, route optimization and analytics.

## 10. MVP acceptance scenarios

- Given two tenants, when a user lists shipments, only their tenant's shipments appear.
- Given a customer with two shipments, when they open tracking, only those shipments appear.
- Given a planned shipment, when pickup is recorded, the timeline and current status reflect the event.
- Given a delayed shipment, when staff enters a reason, the customer sees an appropriate delay message.
- Given a delivered shipment, when staff opens its details, the actual delivery time and available proof are shown.

## 11. Open product decisions

- Which transport modes and shipment types are in scope?
- Are tenants independent logistics companies or branches of one organization?
- Will drivers use the portal directly or will dispatchers record their updates?
- Which milestones, documents and notification channels are mandatory?
- Are rates, invoices, customs and multi-leg shipments required for the first release?
- What shipment volume, retention period and availability targets are expected?

## 12. Repository alignment

The existing Nx workspace has operations and customer portals, shared components and configuration-driven routing. Start with shipment list/detail and customer tracking using the registered modules. The repository roadmap proposes NestJS and MongoDB for persistence. Treat these as implementation choices and validate product scope independently.
