## Ferdous Hasan Ratul

I build backends in TypeScript, Node.js and PostgreSQL. Most of my time goes into the parts users never see: state machines, payment webhooks, and schemas that still make sense three features later.

`CSE @ AIUB, class of 2027` · `SWE Intern @ ALHarih` · `Dhaka, Bangladesh (UTC+6)`

---

### Selected work

**[RentNest](https://github.com/fh-ratul/RENTNEST_REPO)** · rental marketplace · `TypeScript` `Express` `Prisma` `PostgreSQL` `Next.js` `Stripe`

The whole product hangs on one entity. A `RentalRequest` moves a lease through its lifecycle, and every screen and payment reads its state from there:

```mermaid
stateDiagram-v2
    direction LR
    [*] --> PENDING: tenant requests
    PENDING --> APPROVED: owner approves
    APPROVED --> ACTIVE: payment confirmed
    ACTIVE --> COMPLETED: lease ends
    COMPLETED --> [*]
```

Stripe payments are confirmed by webhook rather than trusted from the client. The Prisma schema is split by domain, and the backend is deployed on Vercel. I'm now hardening it toward production quality.

**[Aegis](https://github.com/fh-ratul/AEGIS_REPO)** · AI financial advisor · research prototype

Every request and response passes through independent layers that check user intent, enforce financial-safety rules and validate the agent's output before anything reaches the user.

---


### Changelog

```diff
+ 2026.12  Joined ALHarih as a software engineering intern (backend modules, automated tests)
+ 2026.08  Shipped RentNest v1: full tenant flow, end to end
+ 2023     Started CSE at AIUB
```

---

### Stack

| | |
|---|---|
| **Backend** | Node.js · Express · Prisma · REST |
| **Data** | PostgreSQL · MySQL · MongoDB · Redis |
| **Languages** | TypeScript · JavaScript · C++ · Python |
| **Payments** | Stripe · bKash · SSLCommerz |
| **Frontend** | Next.js · React · Redux · Tailwind |
| **Tooling** | Git · Vercel · Postman |

---

[Portfolio](https://fh-ratul-portfolio.vercel.app) · [LinkedIn](https://linkedin.com/in/f-h-ratul) · [Email](mailto:ferdoushasan387@gmail.com)
