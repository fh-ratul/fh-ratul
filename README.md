<div align="center">

# Ferdous Hasan Ratul

**Backend Engineer** · TypeScript · Node.js · PostgreSQL

I build the parts users never see: state machines, payment webhooks,<br/>
and schemas that still make sense three features later.

[![Portfolio](https://img.shields.io/badge/Portfolio-000000?style=flat-square&logo=vercel&logoColor=white)](https://fh-ratul-portfolio.vercel.app)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=flat-square&logo=linkedin&logoColor=white)](https://linkedin.com/in/f-h-ratul)
[![Email](https://img.shields.io/badge/Email-D14836?style=flat-square&logo=gmail&logoColor=white)](mailto:ferdoushasan387@gmail.com)

</div>

---

### About

I'm a final-year CSE student at **AIUB** (class of 2027) and a software engineering intern at **ALHarih**, where I work on backend modules and automated tests. My work centers on REST APIs, relational data modeling and payment integrations (Stripe, bKash, SSLCommerz).

```ts
const ratul = {
  role: "Backend Engineer",
  based: "Dhaka, Bangladesh (UTC+6)",
  focus: ["API design", "data modeling", "payments", "system design"],
  learning: ["distributed systems", "database internals", "OS & networking"],
  openTo: "backend / full-stack SWE roles",
};
```

---

### How I build

- **Model the domain first.** I get the entities and state transitions right before I write any endpoints.
- **Never trust the client with money.** Payments are confirmed server-side through webhooks.
- **Make it easy to change.** That means modular schemas, clear boundaries and tests where the risk is.

---

### Selected work

#### 🏠 [RentNest](https://github.com/fh-ratul/RENTNEST_REPO)
`TypeScript` `Express` `Prisma` `PostgreSQL` `Next.js` `Stripe`

A full-stack rental marketplace. The whole product hangs on a single `RentalRequest` entity that drives the lease lifecycle. Every screen and every payment reads its state from there.

```mermaid
stateDiagram-v2
    direction LR
    [*] --> PENDING: tenant requests
    PENDING --> APPROVED: owner approves
    APPROVED --> ACTIVE: payment confirmed
    ACTIVE --> COMPLETED: lease ends
    COMPLETED --> [*]
```

- The Stripe payment flow is confirmed by webhook rather than by the client
- The Prisma schema is split by domain, with a custom output path
- The full tenant flow works end to end, and the backend is deployed on Vercel
- **Now:** hardening it toward production quality

#### 🛡️ [Aegis](https://github.com/fh-ratul/AEGIS_REPO)
`AI agents` `LLM guardrails`

An AI financial advisor built on a **layered mediation architecture**. Every request and response passes through independent layers that check user intent, enforce financial-safety rules and validate the agent's output before anything reaches the user.

---

### Changelog

```diff
+ 2026.12  Joined ALHarih as a software engineering intern
+ 2026.08  Shipped RentNest v1: full tenant flow, end to end
+ 2023     Started CSE at AIUB
```

---

### Tech stack

| | |
|---|---|
| **Languages** | ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![C++](https://img.shields.io/badge/C++-00599C?style=flat-square&logo=cplusplus&logoColor=white) ![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) |
| **Backend** | ![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat-square&logo=prisma&logoColor=white) |
| **Databases** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-4169E1?style=flat-square&logo=postgresql&logoColor=white) ![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=flat-square&logo=mysql&logoColor=white) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white) ![Redis](https://img.shields.io/badge/Redis-DC382D?style=flat-square&logo=redis&logoColor=white) |
| **Payments** | ![Stripe](https://img.shields.io/badge/Stripe-635BFF?style=flat-square&logo=stripe&logoColor=white) ![bKash](https://img.shields.io/badge/bKash-E2136E?style=flat-square) ![SSLCommerz](https://img.shields.io/badge/SSLCommerz-0E4C92?style=flat-square) |
| **Frontend** | ![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=flat-square&logo=react&logoColor=black) ![Redux](https://img.shields.io/badge/Redux-764ABC?style=flat-square&logo=redux&logoColor=white) ![Tailwind](https://img.shields.io/badge/Tailwind-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) |
| **Tooling** | ![Git](https://img.shields.io/badge/Git-F05032?style=flat-square&logo=git&logoColor=white) ![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white) ![Postman](https://img.shields.io/badge/Postman-FF6C37?style=flat-square&logo=postman&logoColor=white) |

---

<div align="center">

**Currently reading:** *System Design Interview* by Alex Xu · **Open to:** backend / full-stack roles

</div>
