# Multi-tenant Logistics & Shipment Portal

> Product proposal for discussion, not approved requirements. Priorities, rules and open decisions need stakeholder confirmation.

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

Delayed and Exception are recorded with a reason and can return to an active stage. Cancelled is terminal. Permitted transitions, including cancellation of a draft, remain a product decision. Confirm them before implementing status changes. Delivery confirmation records the actual delivery time. Preserve the milestone history when correcting an event.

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

Each business record belongs to a tenant. Shipments also reference a customer account. Store timestamps in UTC and display them in the selected local time zone. Confirm the default display time zone with stakeholders.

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

Modules are built in dependency order:

1. **Shipments (operations)** — list, detail, creation and status updates.
2. **Customer tracking (customer portal)** — read-only shipment list and timeline on the same shipment contract.
3. **Customers (operations)** — customer and tenant records linked to shipments.
4. **Fleet, then dispatch** — vehicles and drivers, then assigning shipments to them.
5. **Notifications** — triggered by shipment status changes.
6. **Dashboard, then reports** — aggregate data that already exists.
7. **Administration** — users and roles. Authentication uses NextAuth with Keycloak.
8. **Later** — live map tracking, carrier integrations, billing, route optimization and analytics.

## 10. MVP acceptance scenarios

- Given two tenants, when a user lists shipments, only their tenant's shipments appear.
- Given a customer with two shipments, when they open tracking, only those shipments appear.
- Given a planned shipment, when pickup is recorded, the timeline and current status reflect the event.
- Given a delayed shipment, when staff enters a reason, the customer sees an appropriate delay message.
- Given a delivered shipment, when staff opens its details, the actual delivery time and available proof are shown.
- Given a shipment with a reference that already exists in the tenant, when staff saves it, a field-level error appears and the existing shipment is unchanged.
- Given a planned delivery date before the planned pickup date, when staff saves, saving is blocked and the affected fields are identified.
- Given a shipment, when staff assigns a driver and vehicle and records pickup and delivery, the customer timeline shows each step.
- Given a failed notification send, when a shipment is updated, the update stays and the failure is visible to staff.
- Given the primary staff and customer flows, when used with a keyboard and at mobile width, every step can be completed.

## 11. Repository alignment

The existing Nx workspace has operations and customer portals, shared components and configuration-driven routing. Start with shipment list/detail and customer tracking using the registered modules. The repository roadmap proposes NestJS and MongoDB for persistence. Treat these as implementation choices and validate product scope independently.

## 12. Proposed MVP scope and priorities

The first usable release should support the shipment journey from creation through delivery. The following priorities are proposed for stakeholder approval.

| Priority | Scope                                                                                                                           | Exit condition                                                                           |
| -------- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------- |
| Must     | Tenant and customer accounts, shipment creation and search, assignment, milestones, customer tracking and delivery confirmation | A dispatcher can complete a shipment and its customer can see the resulting timeline.    |
| Should   | Exception handling, email notifications, operational summary and branding                                                       | Staff can record an exception, and enabled notifications reflect the relevant milestone. |
| Later    | Live maps, carrier integrations, billing, route optimization and advanced analytics                                             | Prioritize after validating operational demand and data availability.                    |

Account management and tenant separation are prerequisites for a real multi-tenant pilot. The implementation phases in section 9 describe a development sequence; they do not waive these release prerequisites.

## 13. Business rules and acceptance details

- **Shipment reference:** A reference must be unique within a tenant. A duplicate submission shows a field-level error and leaves the existing shipment unchanged.
- **Dates:** The planned delivery date must be on or after the planned pickup date. Invalid dates prevent saving and identify the affected fields.
- **Assignments:** A dispatcher can change a driver or vehicle before delivery. The shipment detail shows the current assignment and records the change in its activity history.
- **Milestones:** Each event records its type, occurrence time and author. The timeline orders events by occurrence time. A correction preserves the original event and identifies the correction.
- **Exceptions:** A delay, failed delivery or cancellation requires a reason. Staff can record the next action for recoverable exceptions. The customer-facing message excludes internal notes.
- **Delivery:** Recording delivery captures the actual delivery time. Proof is optional unless a tenant policy makes it mandatory; the policy is an open decision.
- **Notifications:** When enabled, dispatch, delay and delivery events trigger the corresponding email. A failed send is recorded for staff review and does not undo the shipment update.
- **Empty and failure states:** A list with no matches explains that no shipments were found and offers a way to clear filters. A failed request shows a retry action without discarding entered form values.

These rules are proposed acceptance details. Confirm exception transitions, proof requirements and notification policy before implementation.

## 14. Decisions needed before pilot

| Decision                                                                                   | Suggested owner              | Needed for                                       |
| ------------------------------------------------------------------------------------------ | ---------------------------- | ------------------------------------------------ |
| Transport modes, shipment types, fields and required documents                             | Product and operations       | Final shipment form and validation               |
| Tenant model: independent logistics companies or branches of one organization              | Product                      | Tenant separation and account design             |
| Whether rates, invoices, customs and multi-leg shipments are in the first release          | Product                      | First-release scope                              |
| Driver access and responsibility for milestone updates                                     | Operations                   | Workflow ownership and training                  |
| Allowed status transitions, cancellation and corrections                                   | Product and operations       | Lifecycle acceptance tests                       |
| Mandatory milestones and notification channels, consent, recipients and retry expectations | Product and customer support | Email behavior and support process               |
| Expected volume, retention, response times and availability                                | Product and engineering      | Capacity planning and measurable service targets |
