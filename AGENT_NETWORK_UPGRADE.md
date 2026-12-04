# Naijazone Agent Network Dashboard Upgrade

## Purpose
This upgrade replaces the old two-role mental model with the operational hierarchy defined by the three engagement letters:

**Naijazone HQ Operations → Zonal Coordinator → State Representative & Buyer Marketer → Field Verification Agent → Vendor/Buyer activity**

The existing Field Agent vendor, transaction and settings screens are preserved. A new role-aware network dashboard now provides the missing supervisory and command layers.

## What was wrong in the supplied frontend

1. The frontend recognized only `Sales Agent` and `Sales Coordinator`.
2. There was no real `Zonal Coordinator` role.
3. The old `Sales Coordinator` was described as state-based, so it did not represent the new geopolitical-zone coordinator role.
4. Login redirected `Sales Coordinator` to `/sales-coordinator-dashboard/brands`, but that route does not exist in the supplied project. The existing legacy folder is `/sales-coordinator/...`.
5. There was no explicit chain of command, parent/direct-report model or territory authority boundary.
6. There were no Zonal Coordinator modules for state leadership, zonal verification review, enterprise manufacturers, quarterly performance or inter-state travel assistance.
7. There were no State Representative modules for Field Agent productivity plus buyer acquisition, referral/promo performance and the dual-quota stipend logic.
8. The application flow exposed only two legacy role choices.
9. The higher-role application only had a state selector and could not capture one of Nigeria's six geopolitical zones.
10. The state list in onboarding contained only Rivers and Lagos.

## Compatibility decision

Existing backend accounts that return `Sales Agent` are treated as **Field Verification Agent**.

Existing backend accounts that return `Sales Coordinator` are treated as the legacy equivalent of **State Representative & Buyer Marketer**, because the supplied UI describes that role as state-based. They are not automatically given Zonal Coordinator authority.

New Zonal Coordinator accounts must return `Zonal Coordinator` (or `Independent Zonal Coordinator`).

## New frontend structure

### Field Verification Agent
Preserves the current working pages:
- `/sales-agent-dashboard/vendor`
- `/sales-agent-dashboard/transactions`
- `/sales-agent-dashboard/settings`

Adds:
- `/sales-agent-dashboard/network`

The new Network page shows hierarchy, role authority, vendor performance, verification status, compensation rules and links back into the existing working Field Agent modules.

### State Representative & Buyer Marketer
Uses:
- `/network-dashboard`

Sections:
- Overview
- Command Network
- Verifications
- Buyers & Promotions
- Earnings
- Performance
- Profile

Core role logic represented in the UI:
- Field Agent recruitment/supervision
- Agent production monitoring
- Buyer/order acquisition
- 2.5% vendor verification override
- 2.5% eligible delivered-order commission
- ₦500 first-purchase bounty
- conditional ₦20,000 monthly stipend

### Zonal Coordinator
Uses:
- `/network-dashboard`

Sections:
- Overview
- Command Network
- Verifications
- Enterprise Pipeline
- Earnings
- Performance
- Travel Requests
- Profile

Core role logic represented in the UI:
- State Representative supervision
- zonal vendor production
- final zonal verification oversight
- large-scale indigenous manufacturer pipeline
- 5% zonal verification override
- monthly ₦30,000 stipend with 12-vendor threshold and ₦2,500 deduction per missing vendor
- quarterly vendor bonus tiers
- five-year 0.2% equity eligibility language
- inter-state travel/special assistance workflow

## New registration choices

The public application screen now exposes:
1. Field Verification Agent
2. State Representative & Buyer Marketer
3. Zonal Coordinator

For backward compatibility, State Representative applications still submit `agentRoleType=Sales Coordinator` to the current backend and additionally submit `networkRole=State Representative & Buyer Marketer`.

Zonal applications submit the selected geopolitical zone in both:
- `assignedGeopoliticalZone`
- `zone`

The onboarding state list now contains all 36 states plus FCT.

## Backend contract required for full live leadership data

The supplied ZIP contains no backend implementation. The new dashboard therefore treats missing leadership endpoints as `unavailable` and shows honest empty states rather than fabricated data.

### 1. Network summary
`GET /agents/network/summary`

Suggested response:
```json
{
  "data": {
    "verifiedVendors": 0,
    "pendingVerifications": 0,
    "activeAgents": 0,
    "productiveAgents": 0,
    "activeRepresentatives": 0,
    "statesCovered": 0,
    "buyerOrders": 0,
    "walletBalance": 0,
    "totalEarned": 0,
    "monthlyVendorCount": 0,
    "monthlyBuyerOrders": 0,
    "quarterlyVendorCount": 0,
    "stipendEarned": 0
  }
}
```

### 2. Direct-report network
`GET /agents/network/team`

Return only members the logged-in user is authorized to supervise directly:
- Zonal Coordinator → State Representatives
- State Representative → Field Agents
- Field Agent → empty direct-report list

Each member should include role, state/zone, active status, monthly verified vendor count and buyer-order production where applicable.

### 3. Verification queue
`GET /agents/network/verifications`

Suggested fields:
```json
{
  "businessName": "Example Ltd",
  "ownerName": "Owner",
  "state": "Rivers",
  "agentName": "Agent Name",
  "verificationFee": 10800,
  "paymentStatus": "Paid",
  "status": "Pending Zonal Review",
  "gpsVerified": true,
  "ninVerified": true,
  "cacVerified": true,
  "createdAt": "2026-11-22T12:00:00.000Z"
}
```

For Zonal Coordinator accounts, the backend must scope the queue to the assigned zone. For State Reps, scope to their state/network. For Field Agents, scope to their own submissions.

### 4. Earnings ledger
`GET /agents/network/earnings`

This should return role-aware ledger entries for:
- Field Agent verification commission/stipend
- State Rep agent override, buyer commission, first-purchase bounty and stipend
- Zonal override, stipend and quarterly bonus

Never derive payable balances from frontend-only calculations. The backend ledger remains the source of truth.

### 5. Buyer attribution
`GET /agents/network/buyers`

State Representative only. Link registrations/orders to the representative's shopper referral/promo attribution.

### 6. Enterprise pipeline
`GET /agents/network/enterprise`

Zonal Coordinator only. Suggested stages:
- Prospect
- Contacted
- Assessment
- Registration Started
- Verification Payment Pending
- Verification Review
- Activated
- Lost

### 7. Travel/special assistance
`GET /agents/network/travel-requests`

Zonal Coordinator only. A full implementation should also add create/update actions and require:
- destination/itinerary
- target manufacturers/markets
- concrete deliverables
- itemized expense projection
- requested travel date
- HQ decision
- post-trip receipts
- mission report

## Recommended command/action endpoints
These are not called automatically by the current read-first dashboard until the backend implements them.

- `POST /agents/network/verifications/:id/review`
  - Zonal/HQ authorization only
  - body: `{ "decision": "approve|reject|return", "note": "..." }`

- `POST /agents/network/team/:id/status`
  - authorized supervisor only
  - body: `{ "status": "active|suspended", "reason": "..." }`

- `POST /agents/network/team/:id/assign`
  - used for approved reporting-line/territory reassignment
  - body should contain the new parent and territory assignment

- `POST /agents/network/travel-requests`
  - Zonal Coordinator only

- `PATCH /agents/network/travel-requests/:id`
  - HQ decision or Zonal post-trip completion depending on state/action

## Authorization rules that must be enforced server-side

Frontend hiding is not security. Backend authorization should enforce:

### Field Agent
Can read/update only own profile, own vendors/submissions, own transactions/earnings and own performance.

### State Representative
Can see only assigned state, directly recruited/assigned Field Agents, their production and State Rep buyer attribution. Must not approve zonal verification or see another state outside authority.

### Zonal Coordinator
Can see only states and State Representatives inside assigned geopolitical zone. Can perform permitted zonal verification review and manage zonal enterprise/travel records. Cannot cross zones without HQ authorization.

### HQ
National visibility and final administrative controls.

Every network query/action should resolve scope from the authenticated account on the server, not from a client-supplied state/zone parameter alone.

## Important business-rule items to confirm before backend settlement logic

### Verification fee maximum inconsistency
The State Representative letter describes a 2.5% override up to ₦5,250 on a ₦210,000 enterprise verification fee. The Field Agent and Zonal Coordinator letters use a maximum verification fee of ₦268,750. The backend should use one canonical fee schedule before monetary calculations are finalized.

### State Representative stipend interpretation
The full-stipend target is described as:
- at least 5 active producing agents
- each of those agents verifies at least 5 vendors within the month
- at least 20 completed delivered buyer orders

The underperformance language separately references fewer than 3 active agents or fewer than 10 completed orders. The settlement engine should encode an agreed, explicit matrix for all intermediate cases rather than infer it from wording.

### Approval ownership
The documents mention Zonal final review and HQ compliance approval. The backend should model distinct states, for example:
`Agent Submitted → State Monitoring → Zonal Reviewed → HQ Approved → Commission Eligible`.

That prevents a dashboard click at one level from silently becoming final compliance approval.

## Files added
- `app/lib/agent-network.ts`
- `app/utils/networkApi.ts`
- `app/hooks/useAgentSession.ts`
- `app/components/network/AgentNetworkDashboard.tsx`
- `app/network-dashboard/page.tsx`
- `app/sales-agent-dashboard/network/page.tsx`
- `AGENT_NETWORK_UPGRADE.md`

## Files upgraded
- `app/login/page.tsx`
- `app/page.tsx`
- `app/[role]/page.tsx`
- `app/components/SalesCoordinator.tsx`
- `app/contexts/OnboardingContext.tsx`
- `app/sales-agent-dashboard/layout.tsx`

