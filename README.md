# Growth Systems Academy

An unofficial, browser-based learning platform and practice simulator for a Junior CRM & Marketing Automation Specialist. It is **not** GoHighLevel, Google Ads, Meta Ads or FieldPulse, and it does not connect to live business accounts.

## Learning workspaces

- **Course Home & Lesson Player:** a structured 14-day curriculum with chapter objectives, explanations, official learning resources, practice checklists, knowledge questions and locally saved progress.
- **Hands-on Labs:** seven connected, role-based exercises for WordPress form → GHL intake, consent-aware Workflows, Google Ads phone leads, missed-call recovery, appointments, no-shows, sales close, FieldPulse handoff and end-to-end QA. Lab actions update the same local Contacts, Opportunities, Workflows, Calendar, tasks, call logs and job records used by the product-style workspaces.
- **GoHighLevel Workspace:** fictional Contacts, Opportunities, Pipelines, Workflow Builder, Conversations, Calendars, Forms and CRM settings.
- **Google Ads Lab:** draft Search campaigns, budget and location planning, keyword ideas, negative keywords and simulated conversion events.
- **Meta Ads Lab:** draft campaigns, audience and Lead Form planning, Pixel/CAPI event concepts and a simulated Lead Form → CRM handoff.
- **API & Integrations Lab:** mock REST methods, JSON payloads, duplicate prevention, inbound webhook simulation, Make/Zapier practice and FieldPulse job handoff.
- **Final Project Workshop:** an end-to-end remodeling-company workflow checklist, plus a multi-topic knowledge exam.
- **Resource Library:** links to official HighLevel, Google, Meta, Zapier, Make and FieldPulse learning resources.

## Course map

1. **Days 1–4 — GoHighLevel:** CRM data model, custom fields, tags, duplicate prevention, pipelines, forms, landing pages, workflows, triggers/actions/conditions, SMS/email consent, missed-call text back, calendars, qualification and AI handoff.
2. **Days 5–6 — Google Ads:** Search campaign structure, keywords, negative keywords, geography, budgets, bidding, conversion tracking, GA4, GTM and optimization.
3. **Days 7–8 — Meta Ads:** Business Suite, Ads Manager, audience planning, lead generation, Pixel, Conversions API, retargeting and CRM lead sync.
4. **Days 9–11 — Integrations:** HTTP/REST, JSON, authentication, webhooks, Zapier, Make, FieldPulse, Thumbtack integration options, duplicate prevention and troubleshooting.
5. **Days 12–14 — Business workflow:** lead-to-project mapping, sales handoff, CPL, CAC, ROAS, reporting, final build and assessment.

## Progress and data

- Course completion, lesson answers, checklists, exam answers, campaign drafts, Labs configuration, lab completion and generated demo records are saved in the current browser through `localStorage`.
- The existing CRM simulator records and workflow examples remain in the same browser storage; adding the Academy does not reset that data.
- Use fictional examples only. Do not enter real customer information, API keys, passwords or account credentials.

## Simulation boundaries

No real SMS, email, calls, ads, OAuth connections, API requests, webhooks or FieldPulse jobs are sent or created. Campaigns and integrations are local teaching simulations. The labs teach concepts and operating logic; they do not replace hands-on access to the real products or their current account-specific interfaces and policies.

## Run locally

Open `index.html` through a local static server so the curriculum and stylesheet load correctly:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## GitHub Pages

The included Pages workflow publishes the repository root. Ensure **Settings → Pages → Build and deployment → GitHub Actions** is selected, then push to `main`.

## Automated checks

GitHub Actions parses the main inline application JavaScript, the separate curriculum data file and the connected `labs.js` module. It also verifies that the Academy stylesheet and required scripts are referenced by the page.
